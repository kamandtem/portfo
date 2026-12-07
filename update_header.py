from pathlib import Path
import re

# 1. اضافه کردن استایل‌های اختصاصی محفظه مقعر هدر (Websima Notch) به globals.css
css_path = Path("src/app/globals.css")
css = css_path.read_text(encoding="utf-8")

notch_css = """
/* ==================== WEBSIMA-STYLE HEADER CENTER NOTCH ==================== */
.websima-notch {
  position: relative;
  background-color: #ffffff;
  border-bottom-left-radius: 30px;
  border-bottom-right-radius: 30px;
}

.websima-notch::before,
.websima-notch::after {
  content: "";
  position: absolute;
  top: 0;
  width: 34px;
  height: 34px;
  pointer-events: none;
}

.websima-notch::before {
  left: -34px;
  background: radial-gradient(circle at 0 100%, transparent 34px, #ffffff 34.5px);
}

.websima-notch::after {
  right: -34px;
  background: radial-gradient(circle at 100% 100%, transparent 34px, #ffffff 34.5px);
}
"""

if "websima-notch" not in css:
    css = css.rstrip() + "\n" + notch_css
    css_path.write_text(css, encoding="utf-8")
    print("Updated src/app/globals.css with concave notch styles.")

# 2. بازطراحی ساختار هدر و اتصال آن به Hero در src/app/page.tsx
page_path = Path("src/app/page.tsx")
code = page_path.read_text(encoding="utf-8")

# اضافه کردن state برای منوی موبایل
if "mobileMenuOpen" not in code:
    code = code.replace(
        "const [formSent, setFormSent] = useState(false);",
        "const [formSent, setFormSent] = useState(false);\n  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);",
        1,
    )

new_header_and_hero_open = r'''{/* ==================== 1. HEADER WITH SEAMLESS WEBSIMA NOTCH ==================== */}
      <header className="relative z-50 bg-white">
        {/* زبانه سرمه‌ای ظریف در لبه بالایی وسط صفحه (مشابه وب‌سیما) */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-24 h-2.5 bg-[#0a0c2c] rounded-b-xl z-40"
        />

        <div className="max-w-[1460px] mx-auto px-4 sm:px-8 h-[76px] flex items-center justify-between relative">
          {/* منوی سمت راست */}
          <nav className="hidden lg:flex items-center gap-8 text-[13.5px] font-medium text-[#1e1e38]">
            <a
              href="#services"
              className="flex items-center gap-2 hover:text-[#1632f5] transition"
            >
              <svg className="w-4 h-4 text-[#0a0c2c]" viewBox="0 0 24 24" fill="currentColor">
                <rect x="3" y="3" width="7" height="7" rx="1.8" />
                <rect x="14" y="3" width="7" height="7" rx="1.8" />
                <rect x="3" y="14" width="7" height="7" rx="1.8" />
                <circle cx="17.5" cy="17.5" r="3.5" />
              </svg>
              <span>خدمات کمند</span>
            </a>
            <a
              href="#portfolio"
              className="flex items-center gap-2 hover:text-[#1632f5] transition"
            >
              <svg className="w-4 h-4 text-[#0a0c2c]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z" />
              </svg>
              <span>نمونه‌کارها</span>
            </a>
            <a
              href="#academy"
              className="flex items-center gap-2 hover:text-[#1632f5] transition"
            >
              <svg className="w-4 h-4 text-[#0a0c2c]" viewBox="0 0 24 24" fill="currentColor">
                <rect x="3" y="4" width="18" height="16" rx="3.5" />
                <path d="M10 9.2l5 2.8-5 2.8V9.2z" fill="#ffffff" />
              </svg>
              <span>تولید محتوا</span>
            </a>
          </nav>

          {/* دکمه منوی موبایل */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="باز کردن منو"
            className="lg:hidden w-10 h-10 rounded-xl bg-[#f4f5f8] text-[#15152b] flex items-center justify-center cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              {mobileMenuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>

          {/* محفظه مرکزی لوگو: یکپارچه با هدر و بیرون‌زده روی لبه بالایی Hero با انحنای مقعر */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 z-30 flex flex-col items-center">
            <a
              href="#"
              className="websima-notch w-[150px] sm:w-[190px] pt-3 sm:pt-4 pb-3.5 sm:pb-4 px-4 flex flex-col items-center justify-center"
            >
              <img
                src="/images/logo.png"
                alt="کمند استودیو"
                className="h-11 sm:h-14 w-auto object-contain"
              />
              <span className="text-[9px] sm:text-[10px] tracking-[0.22em] text-[#1e1e38]/75 font-extrabold mt-1">
                KAMAND STUDIO
              </span>

              {/* الماس ظریف پایین محفظه لوگو (مشابه وب‌سیما) */}
              <span
                aria-hidden="true"
                className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-white rotate-45 rounded-[4px] flex items-center justify-center"
              >
                <span className="w-2.5 h-2.5 rounded-[2px] bg-gradient-to-tr from-[#0a0c2c] to-[#e85a34]" />
              </span>
            </a>
          </div>

          {/* منوی سمت چپ + دکمه کپسولی درخواست مشاوره */}
          <div className="flex items-center gap-7">
            <nav className="hidden lg:flex items-center gap-7 text-[13.5px] font-medium text-[#1e1e38]">
              <a
                href="#team"
                className="flex items-center gap-1.5 hover:text-[#1632f5] transition"
              >
                <svg className="w-4 h-4 text-[#0a0c2c]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 5l-7 14-2.5-5.5L4 11l15-6z" />
                </svg>
                <span>تیم ما</span>
              </a>
              <a href="#about" className="hover:text-[#1632f5] transition">
                درباره ما
              </a>
              <a href="#contact" className="hover:text-[#1632f5] transition">
                تماس با ما
              </a>
            </nav>

            <button
              onClick={() => setConsultOpen(true)}
              className="relative px-4 sm:px-5 py-2.5 rounded-full bg-[#f4f5f8] hover:bg-[#eaecf3] text-xs sm:text-[13px] font-bold text-[#15152b] transition flex items-center gap-2.5 cursor-pointer"
            >
              <span className="w-2.5 h-2.5 rotate-45 rounded-[2px] bg-gradient-to-tr from-[#0a0c2c] to-[#e85a34] shrink-0" />
              <span>درخواست مشاوره</span>
            </button>
          </div>
        </div>

        {/* منوی کشویی موبایل */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden bg-white border-t border-slate-100 px-6 pb-5 pt-8"
            >
              <div className="flex flex-col gap-3 text-sm font-bold text-[#1e1e38]">
                <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#1632f5]">خدمات کمند</a>
                <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#1632f5]">نمونه‌کارها</a>
                <a href="#academy" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#1632f5]">تولید محتوا</a>
                <a href="#team" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#1632f5]">تیم ما</a>
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#1632f5]">درباره ما</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#1632f5]">تماس با ما</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ==================== 2. HERO SECTION (INTERLOCKED WITH HEADER NOTCH) ==================== */}
      <section className="max-w-[1480px] mx-auto px-3 sm:px-5 pt-0">
        <div className="relative h-[470px] sm:h-[560px] rounded-[36px] sm:rounded-[46px] overflow-hidden bg-[#0a0e29]">'''

pattern = re.compile(
    r'\{\/\*\s*====================\s*1\.\s*HEADER[\s\S]*?<section[^>]*>\s*<div className="relative h-\[460px\][^>]*>',
    re.MULTILINE,
)

if not pattern.search(code):
    raise SystemExit("Could not find header/hero block in src/app/page.tsx")

code = pattern.sub(new_header_and_hero_open, code, count=1)
page_path.write_text(code, encoding="utf-8")
print("Done! Header redesigned to match Websima and interlocked with Hero.")