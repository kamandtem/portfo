import os, zipfile

EXCLUDE_DIRS = {"node_modules", ".next", ".git", "__pycache__", ".vercel"}
EXCLUDE_FILES = {"package-lock.json"}
EXCLUDE_EXT = {".mp4", ".mov", ".zip", ".woff", ".woff2", ".ttf", ".otf"}
MAX_FILE_MB = 2  # فایل‌های بزرگ‌تر از این رد می‌شن

out = "project_for_claude.zip"
skipped = []

with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk("."):
        dirs[:] = [d for d in dirs if d not in EXCLUDE_DIRS]
        for f in files:
            p = os.path.join(root, f)
            ext = os.path.splitext(f)[1].lower()
            if f in EXCLUDE_FILES or f == out or ext in EXCLUDE_EXT:
                skipped.append(p)
                continue
            if os.path.getsize(p) > MAX_FILE_MB * 1024 * 1024:
                skipped.append(p)
                continue
            z.write(p)

print("ساخته شد:", out)
print("رد شده‌ها:")
for s in skipped:
    print("  ", s)