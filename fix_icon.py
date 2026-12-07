from pathlib import Path
import re

file_path = Path("src/app/page.tsx")
code = file_path.read_text(encoding="utf-8")

# ۱. حذف Instagram از ایمپورت lucide-react
code = re.sub(r"^\s*Instagram,\s*\n", "", code, flags=re.MULTILINE)

# ۲. جایگزینی تگ Instagram با SVG استاندارد
insta_svg = """<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>"""
code = re.sub(r"<Instagram\s+className=\"w-4 h-4\"\s*/>", insta_svg, code)

file_path.write_text(code, encoding="utf-8")
print("Done! Instagram icon fixed in src/app/page.tsx")