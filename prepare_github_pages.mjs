#!/usr/bin/env node
/*
 آماده‌سازی پروژه‌ی Next.js برای انتشار روی GitHub Pages.
 اجرا (داخل پوشه‌ی اصلی سایت، کنار package.json):
     node prepare_github_pages.mjs
 چند بار اجرا کردنش مشکلی ندارد.
*/
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const p = (...a) => path.join(ROOT, ...a);
const log = (m) => console.log("•", m);

const CONFIG = `import type { NextConfig } from "next";

// در GitHub Actions مقدار NEXT_PUBLIC_BASE_PATH برابر /نام-ریپو می‌شود؛ روی لوکال خالی است.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
`;

const ASSET_TS = `// مسیر پایه برای GitHub Pages (مثلاً /kamand-studio)؛ روی لوکال خالی است.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => \`\${BASE_PATH}\${path}\`;
`;

const WORKFLOW = `name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - name: Build
        env:
          # اگر ریپو به شکل USERNAME.github.io باشد مسیر پایه خالی می‌ماند
          NEXT_PUBLIC_BASE_PATH: \${{ !endsWith(github.repository, '.github.io') && format('/{0}', github.event.repository.name) || '' }}
        run: npm run build
      - run: touch out/.nojekyll
      - uses: actions/upload-pages-artifact@v3
        with:
          path: out

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
`;

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(f));
    else if (/\.tsx?$/.test(e.name)) out.push(f);
  }
  return out;
}

function patchConfig() {
  const cfg = p("next.config.ts");
  if (fs.existsSync(cfg)) {
    const old = fs.readFileSync(cfg, "utf8");
    if (old.includes('output: "export"')) return log("next.config.ts قبلاً تنظیم شده؛ رد شد");
    fs.copyFileSync(cfg, p("next.config.ts.bak"));
    log("نسخه‌ی قبلی در next.config.ts.bak ذخیره شد");
  }
  fs.writeFileSync(cfg, CONFIG);
  log("next.config.ts به خروجی استاتیک تغییر کرد");
}

function patchSources() {
  fs.mkdirSync(p("src", "lib"), { recursive: true });
  fs.writeFileSync(p("src", "lib", "asset.ts"), ASSET_TS);
  const attr = /(\w+)=\s*"(\/(?:images|videos)\/[^"]+)"/g;
  const lit = /(?<!asset\()"(\/(?:images|videos)\/[^"]+)"/g;
  let changed = 0;
  for (const f of walk(p("src"))) {
    if (path.basename(f) === "asset.ts") continue;
    const s = fs.readFileSync(f, "utf8");
    let n = s.replace(attr, (_, a, v) => `${a}={asset("${v}")}`);
    n = n.replace(lit, (_, v) => `asset("${v}")`);
    if (n === s) continue;
    if (!n.includes('from "@/lib/asset"')) {
      const i = n.search(/^import /m);
      const imp = 'import { asset } from "@/lib/asset";\n';
      n = i >= 0 ? n.slice(0, i) + imp + n.slice(i) : imp + n;
    }
    fs.writeFileSync(f, n);
    changed++;
    log(`مسیر فایل‌ها در ${path.relative(ROOT, f)} اصلاح شد`);
  }
  if (!changed) log("مسیر عکس/ویدیویی برای اصلاح پیدا نشد (یا قبلاً انجام شده)");
}

function patchFonts() {
  const pub = p("public", "fonts");
  const dst = p("src", "app", "fonts");
  if (fs.existsSync(pub)) {
    fs.mkdirSync(dst, { recursive: true });
    for (const f of fs.readdirSync(pub)) fs.renameSync(path.join(pub, f), path.join(dst, f));
    fs.rmdirSync(pub);
    log("فونت‌ها به src/app/fonts منتقل شد");
  }
  const css = p("src", "app", "globals.css");
  if (fs.existsSync(css)) {
    const t = fs.readFileSync(css, "utf8");
    const n = t.replaceAll('url("/fonts/', 'url("./fonts/').replaceAll("url('/fonts/", "url('./fonts/");
    if (n !== t) { fs.writeFileSync(css, n); log("آدرس فونت‌ها در globals.css نسبی شد"); }
    const left = n.match(/url\(["']?\/(?:images|videos)\/[^)]*\)/g);
    if (left) console.log("⚠ در CSS هنوز آدرس مطلق دارید و باید دستی اصلاح شود:", left);
  }
}

function writeWorkflow() {
  const f = p(".github", "workflows", "deploy.yml");
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, WORKFLOW);
  log("فایل .github/workflows/deploy.yml ساخته شد");
}

if (!fs.existsSync(p("package.json")) || !fs.existsSync(p("src"))) {
  console.error("خطا: این اسکریپت را داخل پوشه‌ی اصلی پروژه (کنار package.json) اجرا کنید.");
  process.exit(1);
}
patchConfig(); patchSources(); patchFonts(); writeWorkflow();
console.log("\nتمام شد. حالا: git add . && git commit -m \"github pages\" && git push");
console.log("و در GitHub: Settings → Pages → Source = GitHub Actions");
