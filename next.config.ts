import type { NextConfig } from "next";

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
