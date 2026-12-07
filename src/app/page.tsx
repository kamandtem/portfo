"use client";

import { asset } from "@/lib/asset";
import React, { useRef, useState } from "react";
import OrganicWave from "@/components/OrganicWave";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Send,
  ArrowUpLeft,
  X,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  FileDown,
  Radio,
  Newspaper,
  ArrowUpRight,
} from "lucide-react";

type Category = "all" | "web-app" | "org";

interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: Category;
  badge: string;
  accent: string;
  bgGradient: string;
  image?: string;
  link?: string;
  description: string;
}

const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { id: "tehransp", title: "فروشگاه تهران اسپیکر", subtitle: "Tehran Speaker · فروشگاه اینترنتی", category: "web-app", badge: "SPECIAL", accent: "from-sky-400 to-blue-600", bgGradient: "from-[#0c1e49] via-[#102e69] to-[#07142e]", image: asset("/images/tehransp.webp"), description: "طراحی تجربه فروش آنلاین تجهیزات صوتی با ویترین محصول، دسته‌بندی برندها و معرفی تصویری محصولات." },
  { id: "gplus", title: "جی‌پلاس موبایل", subtitle: "GPlus Mobile · وب‌سایت برند", category: "web-app", badge: "SPECIAL", accent: "from-orange-400 to-rose-500", bgGradient: "from-[#3d1c1b] via-[#a73721] to-[#281a1c]", image: asset("/images/gplus.webp"), description: "طراحی وب‌سایت معرفی محصولات جی‌پلاس با روایت تصویری و صفحه‌های اختصاصی محصولات." },
  { id: "greengold", title: "گالری گرین‌گلد", subtitle: "Green Gold Gallery · فروشگاه طلا", category: "web-app", badge: "SPECIAL", accent: "from-emerald-400 to-yellow-500", bgGradient: "from-[#0d3429] via-[#184b3d] to-[#10251f]", image: asset("/images/greengoldgallery.webp"), description: "طراحی فروشگاه جواهرات با فضای مینیمال، رنگ‌های سبز و طلایی و نمایش شاخص محصولات." },
  { id: "laleh", title: "لاله مهرگان", subtitle: "Laleh Mehregan · فروشگاه کالای خواب", category: "web-app", badge: "SPECIAL", accent: "from-pink-300 to-purple-500", bgGradient: "from-[#5a3652] via-[#824b73] to-[#352039]", image: asset("/images/laleh-1.webp"), description: "طراحی سایت برند نساجی با ویترین محصولات، معرفی مجموعه و هویت بصری گرم و لطیف." },
  { id: "hatron", title: "هاترون", subtitle: "Hatron · فروشگاه لوازم دیجیتال", category: "web-app", badge: "SPECIAL", accent: "from-red-400 to-red-700", bgGradient: "from-[#401719] via-[#8f2224] to-[#281316]", image: asset("/images/hatron.webp"), description: "طراحی فروشگاه لوازم دیجیتال با معرفی تصویری محصولات و ترکیب بخش‌های محتوایی و فروش." },
  { id: "narmak", title: "نارمک", subtitle: "Narmak · برند خشکبار و صادرات", category: "org", badge: "SPECIAL", accent: "from-lime-300 to-green-600", bgGradient: "from-[#26351a] via-[#5c7738] to-[#17251a]", image: asset("/images/narmak.webp"), description: "طراحی سایت شرکتی و معرفی برند فعال در حوزه خشکبار، باغداری و صادرات بین‌المللی." },
  { id: "bolej", title: "بلج", subtitle: "Bolej · فروشگاه مبلمان", category: "web-app", badge: "SPECIAL", accent: "from-amber-400 to-blue-600", bgGradient: "from-[#172d54] via-[#194078] to-[#111827]", image: asset("/images/mobl.webp"), description: "طراحی فروشگاه مبلمان با ارائه دسته‌بندی‌ها، محصولات و تجربه خرید آنلاین یکپارچه." },
  { id: "bonmano", title: "بن‌مانو", subtitle: "Bonmano · فروشگاه قهوه", category: "web-app", badge: "SPECIAL", accent: "from-emerald-400 to-teal-600", bgGradient: "from-[#0c3834] via-[#126b59] to-[#082c2a]", image: asset("/images/bonmano-1.webp"), description: "طراحی فروشگاه اینترنتی بن‌مانو با معرفی محصولات قهوه و تجربه‌ای گرم و یکپارچه." },
];

const CLIENTS = [
  "وزارت آموزش و پرورش",
  "نوسازی مدارس فارس",
  "استانداری فارس",
  "گمرک جمهوری اسلامی",
  "دکتر وزیری (متخصص قلب)",
  "کلینیک دکتر شریفی",
  "مطب دکتر نیازی",
  "دکتر توکلی‌نیا",
  "فروشگاه رزا (ROZA)",
  "اپلیکیشن داروتو",
];

const TEAM_MEMBERS = [
  {
    name: "محمدرضا ارجمند",
    role: "موسس، برنامه‌نویس و مدیر خلاقیت",
    image: asset("/images/me.jpg"),
    highlight: true,
  },
  {
    name: "سید دانیال معلی",
    role: "متخصص سئو و توسعه‌دهنده وب",
    image: asset("/images/danial.jpg"),
    highlight: true,
  },
  {
    name: "آرش کریمی",
    role: "تدوینگر و موشن‌گرافیست",
    image: asset("/images/team/arash.webp"),
    initials: "آک",
    color: "from-blue-600 to-indigo-800",
  },
  {
    name: "سارا رضایی",
    role: "طراح UI/UX و گرافیک",
    image: asset("/images/team/sara.jpg"),
    initials: "سر",
    color: "from-purple-600 to-pink-700",
  },
  {
    name: "امیرحسین مرادی",
    role: "عکاس و تصویربردار تبلیغاتی",
    image: asset("/images/team/amirhossein.webp"),
    initials: "ام",
    color: "from-cyan-600 to-blue-800",
  },
  {
    name: "بهناز",
    role: "استراتژیست محتوای اینستاگرام",
    image: asset("/images/team/behnaz.jpg"),
    initials: "نش",
    color: "from-orange-500 to-rose-700",
  },
];

const TEAM_TILE_POSITIONS = [
  "sm:col-start-3 sm:row-start-2 sm:col-span-2 sm:row-span-3",
  "sm:col-start-5 sm:row-start-3 sm:row-span-2",
  "sm:col-start-1 sm:row-start-4 sm:row-span-2",
  "sm:col-start-2 sm:row-start-1 sm:row-span-2",
  "sm:col-start-5 sm:row-start-1 sm:row-span-2",
  "sm:col-start-6 sm:row-start-4 sm:row-span-2",
];

export default function KamandStudioPage() {
  const [activeTab, setActiveTab] = useState<Category>("all");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  );
  const [consultOpen, setConsultOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const portfolioTrackRef = useRef<HTMLDivElement>(null);
  const [activeServiceVideo, setActiveServiceVideo] = useState<number | null>(null);

  const filteredProjects =
    activeTab === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeTab);

  return (
    <div className="min-h-screen bg-white text-[#15152b]">
      <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
        <defs>
          <clipPath id="ticket-card-shape" clipPathUnits="objectBoundingBox">
            <path d="M .12 0 H .88 C .95 0 .99 .04 .99 .12 V .24 C .99 .29 .94 .30 .94 .35 V .65 C .94 .70 .99 .71 .99 .76 V .88 C .99 .96 .95 1 .88 1 H .12 C .05 1 .01 .96 .01 .88 V .76 C .01 .71 .06 .70 .06 .65 V .35 C .06 .30 .01 .29 .01 .24 V .12 C .01 .04 .05 0 .12 0 Z" />
          </clipPath>
        </defs>
      </svg>
      {/* ==================== 1. HEADER WITH SEAMLESS WEBSIMA NOTCH ==================== */}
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
                src={asset("/images/logo.png")}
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
        <div className="relative h-[470px] sm:h-[560px] rounded-[36px] sm:rounded-[46px] overflow-hidden bg-[#0a0e29]">
          {/* ویدیوی پس‌زمینه (مسیر public/videos/hero.mp4) */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-85"
          >
            <source src={asset("/videos/hero.mp4")} type="video/mp4" />
          </video>

          {/* گرادیان جایگزین و روی ویدیو برای خوانایی */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#070720]/90 via-[#1632f5]/25 to-transparent" />

          {/* بج دست‌خطی گوشه پایین-راست (دقیقاً مشابه «نتیجه مهم است!» وب‌سیما) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute bottom-8 right-6 sm:bottom-12 sm:right-12 z-20 text-right"
          >
            <div className="inline-block bg-[#12164a]/80 backdrop-blur-md border border-white/15 rounded-[28px] px-7 py-5 shadow-2xl">
              <h1 className="font-hand text-3xl sm:text-5xl text-white leading-tight drop-shadow">
                نتیجه مهم است!
              </h1>
              <p className="text-white/90 text-sm sm:text-base font-bold mt-2">
                استودیو خلاقیت و توسعه دیجیتال کمند
              </p>
              <p className="text-white/60 text-xs tracking-wider mt-0.5">
                Kamand Creative & Digital Studio
              </p>
            </div>
          </motion.div>

          {/* برش منحنی سفید پایین هیرو */}
          <OrganicWave solidColor="#ffffff" position="bottom" variant="hero" className="h-32 sm:h-48 z-10" />
        </div>
      </section>

      {/* ==================== 3. INTRO & 3 SERVICES CARDS ==================== */}
      <section id="services" className="max-w-[1420px] mx-auto px-4 py-16 sm:py-24 text-center">
        <div className="flex flex-col items-center">
          <span className="mb-3 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#e85a34] bg-white">
            <span className="h-3 w-3 rounded-full bg-[#070720]" />
          </span>
          <span className="font-hand text-3xl sm:text-4xl font-bold text-[#e85a34]">
            کمند استودیو
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#15152b] mt-3">
            چگونه به کسب‌وکار شما کمک می‌کنیم؟
          </h2>
          <p className="max-w-2xl text-slate-500 text-sm sm:text-base leading-8 mt-4">
            ما ترکیب مطلوبی از برنامه‌نویسی، طراحی گرافیک و تولید محتوای ویدیویی
            خلق کرده‌ایم تا برند شما در وب، اپلیکیشن و شبکه‌های اجتماعی متمایز،
            حرفه‌ای و سودآور دیده شود.
          </p>
        </div>

        {/* ۳ کارت سرویس دقیقاً با استایل آبی-سرمه‌ای وب‌سیما */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
          {[
            {
              hand: "طراحی وب‌سایت و اپلیکیشن",
              en: "WEB & APP",
              enSub: "DEVELOPMENT",
              video: asset("/videos/services/webdisign-1.mp4"),
              title: "طراحی وب‌سایت و اپلیکیشن",
              sub: "Web & Mobile Applications",
              desc: "طراحی و توسعه وب‌سایت‌های مدرن، سریع و سئومحور و اپلیکیشن‌های اختصاصی موبایل با تجربه کاربری بی‌نقص برای فروشگاه‌ها، پزشکان و سازمان‌ها.",
            },
            {
              hand: "تولید محتوا و تصویربرداری",
              en: "CONTENT &",
              enSub: "VIDEOGRAPHY",
              video: asset("/videos/services/digitalmarketing-1.mp4"),
              title: "عکاسی، تصویربرداری و تولید محتوا",
              sub: "Instagram & YouTube Production",
              desc: "عکاسی تبلیغاتی، تصویربرداری سینمایی و تولید ریلز و ویدیوهای یوتیوب با سناریوی حرفه‌ای برای جذب مخاطب هدفمند و رشد ارگانیک.",
            },
            {
              hand: "طراحی گرافیک و برندینگ",
              en: "GRAPHIC",
              enSub: "DESIGN",
              video: asset("/videos/services/digital-strategy-1.mp4"),
              title: "طراحی گرافیک و هویت بصری",
              sub: "Visual Identity & Branding",
              desc: "طراحی لوگو، پوسترهای تبلیغاتی، گرافیک محیطی، اینفوگرافیک و ست اداری با استانداردهای روز برای خلق یک تصویر ماندگار از برند شما.",
            },
          ].map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="flex flex-col items-center text-center"
            >
              <div
                className="service-ticket-card group w-full aspect-square max-w-[360px] relative overflow-hidden"
                onMouseEnter={() => setActiveServiceVideo(idx)}
                onMouseLeave={() => setActiveServiceVideo(null)}
                onFocus={() => setActiveServiceVideo(idx)}
                onBlur={() => setActiveServiceVideo(null)}
                tabIndex={0}
              >
                {activeServiceVideo === idx && (
                  <video
                    key={service.video}
                    src={service.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-label={`ویدیو ${service.title}`}
                    className="absolute inset-0 z-0 h-full w-full object-cover animate-[service-video-in_350ms_ease-out_both]"
                  />
                )}
                <div className="service-card-bg absolute inset-0 z-10 flex flex-col justify-between items-center p-6 sm:p-8 text-white opacity-75 transition-opacity duration-500 ease-in-out group-hover:opacity-0 group-hover:delay-200 group-focus:opacity-0 group-focus:delay-200">
                  <div className="absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/10 blur-2xl transition duration-500 group-hover:scale-125" />
                  <span className="font-hand text-xl text-cyan-200 self-end z-10">
                    {service.hand}
                  </span>
                  <div className="text-left w-full z-10 my-auto">
                    <div className="text-3xl font-black tracking-tight leading-none">
                      {service.en}
                    </div>
                    <div className="text-2xl font-light tracking-wide text-white/80 mt-1">
                      {service.enSub}
                    </div>
                  </div>
                  <div className="w-12 h-1 rounded-full bg-white/30 self-start" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-[#15152b] mt-6">
                {service.title}
              </h3>
              <span className="text-xs text-slate-400 mt-1">{service.sub}</span>
              <p className="text-slate-500 text-sm leading-7 mt-3 px-2">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ==================== 4. PORTFOLIO SECTION (DARK NAVY + VERTICAL CARDS) ==================== */}
      <section
        id="portfolio"
        className="relative bg-[#070720] text-white pt-36 sm:pt-44 pb-20 overflow-hidden"
      >
        {/* منحنی بالای بخش سرمه‌ای */}
        <OrganicWave solidColor="#ffffff" position="top" variant="navy-top" className="h-24 sm:h-36 z-10" />

        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h2 className="font-hand text-4xl sm:text-5xl">
              <span className="text-[#e85a34]">نتایج</span> قصه‌گوی افتخارات ما
            </h2>
            <p className="text-white/90 font-bold text-base sm:text-lg mt-3">
              نمونه‌کارهای طراحی وب‌سایت، اپلیکیشن و تولید محتوای کمند استودیو
            </p>
            <p className="text-white/50 text-xs sm:text-sm mt-2">
              برای ما نتیجه مهم است؛ تمام پروژه‌ها با دقت، سرعت و هویت بصری اختصاصی اجرا شده‌اند.
            </p>
          </div>

          {/* تب‌های فیلتر نمونه‌کارها (دقیقاً مشابه وب‌سیما) */}
          <div className="flex flex-wrap items-center justify-between gap-4 mt-10 border-b border-white/10 pb-5">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {[
                { id: "all", label: "همه نمونه‌کارها" },
                { id: "web-app", label: "وب‌سایت و اپلیکیشن" },
                { id: "org", label: "پروژه‌های سازمانی" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as Category)}
                  className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-[#1632f5] text-white shadow-[0_0_20px_rgba(22,50,245,0.6)]"
                      : "bg-white/5 text-white/70 hover:bg-white/10 border border-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="text-white/40 text-sm tracking-widest font-semibold hidden sm:inline">
              Success Stories
            </span>
          </div>

          {/* کارت‌های رنگی و عمودی با پیش‌نمایش پروژه، الهام‌گرفته از قالب مرجع */}
          <div className="relative">
          <button
            type="button"
            aria-label="نمونه‌کارهای قبلی"
            onClick={() => portfolioTrackRef.current?.scrollBy({ left: -320, behavior: "smooth" })}
            className="absolute -left-2 sm:left-0 top-1/2 z-20 hidden sm:flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#111137]/90 text-white shadow-xl backdrop-blur transition hover:bg-[#1632f5]"
          ><ChevronLeft className="h-5 w-5" /></button>
          <button
            type="button"
            aria-label="نمونه‌کارهای بعدی"
            onClick={() => portfolioTrackRef.current?.scrollBy({ left: 320, behavior: "smooth" })}
            className="absolute -right-2 sm:right-0 top-1/2 z-20 hidden sm:flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#111137]/90 text-white shadow-xl backdrop-blur transition hover:bg-[#1632f5]"
          ><ChevronRight className="h-5 w-5" /></button>
          <div ref={portfolioTrackRef} className="flex gap-7 overflow-x-auto no-scrollbar px-2 py-12 snap-x snap-mandatory scroll-smooth">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -10, scale: 1.015 }}
                  onClick={() => setSelectedProject(item)}
                  className="min-w-[210px] sm:min-w-[230px] h-[400px] sm:h-[430px] rounded-[30px] overflow-visible relative cursor-pointer snap-center flex flex-col justify-between group"
                >
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 z-20 text-xl leading-none text-[#e85a34] drop-shadow">★</span>
                  <span className={`absolute -top-1 left-1/2 -translate-x-1/2 z-20 rounded-t-lg rounded-b-xl px-4 py-1 text-[10px] font-black tracking-wider text-white bg-gradient-to-r ${item.accent}`}>
                    {item.badge}
                  </span>
                  <div className={`portfolio-ticket-card relative h-full rounded-[30px] overflow-hidden bg-gradient-to-br ${item.bgGradient} shadow-[0_22px_55px_rgba(0,0,0,0.28)] ring-1 ring-white/15 transition-shadow duration-300 group-hover:shadow-[0_28px_70px_rgba(0,0,0,0.42)]`}>
                    <div className="absolute inset-0 overflow-hidden rounded-[30px]">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover object-center opacity-90 transition duration-700 group-hover:scale-110 group-hover:blur-[3px]"
                        />
                      )}
                      <div className={`absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/85`} />
                      <div className={`absolute inset-0 bg-gradient-to-b ${item.bgGradient} opacity-25 mix-blend-multiply`} />
                    </div>
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-end px-4 pb-8 text-center text-white">
                      <h3 className="text-lg font-extrabold drop-shadow-lg">{item.title}</h3>
                      <p className="mt-1 text-[10px] leading-5 text-white/75" dir="auto">{item.subtitle}</p>
                      <span className="mt-5 inline-flex translate-y-2 items-center rounded-full border border-white/40 bg-white/15 px-4 py-2 text-xs font-bold opacity-0 shadow-lg backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">دیدن نمونه‌کار</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          </div>
        </div>

        {/* ==================== 5. CLIENTS & +40 STATS ==================== */}
        <div className="max-w-6xl mx-auto px-4 mt-10 pt-12 border-t border-white/10">
          <div className="grid grid-cols-2 gap-px bg-[#292b72]/55 sm:grid-cols-3 md:grid-cols-5">
            {CLIENTS.map((client, i) => (
              <div
                key={i}
                style={{
                  "--client-blur-duration": `${13 + (i % 5) * 2}s`,
                  "--client-blur-delay": `${-((i * 3) % 17)}s`,
                } as React.CSSProperties}
                className="client-blur-item flex h-20 items-center justify-center bg-[#070720] px-3 text-center text-xs font-medium tracking-wide text-white/55 sm:text-sm"
              >
                {client}
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <div className="text-5xl sm:text-6xl font-black tracking-tight text-white">
              +40
            </div>
            <div className="text-xs tracking-widest text-white/50 uppercase mt-1">
              Successful Projects
            </div>
            <p className="font-hand text-3xl sm:text-4xl text-white mt-3">
              اعتماد شما شایسته تقدیر است
            </p>
          </div>
        </div>

        {/* منحنی پایین بخش سرمه‌ای */}
        <OrganicWave solidColor="#ffffff" position="bottom" variant="navy-bottom" className="h-24 sm:h-36 z-10" />
      </section>

      {/* ==================== 6. FOUNDER SECTION (MOHAMMADREZA ARJMAND) ==================== */}
      <section id="about" className="max-w-6xl mx-auto px-4 py-20 sm:py-28">
        <div dir="ltr" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* عکس پرتره محمدرضا ارجمند */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative flex h-[410px] w-full max-w-[420px] items-end justify-center sm:h-[500px]">
              <div className="service-ticket-card absolute bottom-5 left-[10%] h-[72%] w-[80%] bg-[#1632f5]" />
              <img
                src={asset("/images/me-cutout.png")}
                alt="محمدرضا ارجمند"
                className="relative z-10 h-full w-full object-contain object-bottom"
              />
            </div>
          </div>

          {/* متن معرفی و تیتر دست‌خطی نارنجی (دقیقاً مشابه وب‌سیما) */}
          <div dir="rtl" className="lg:col-span-7 text-right">
            <span className="font-hand text-2xl text-slate-500 block">
              به ما محول کنید
            </span>
            <h2 className="font-hand text-4xl sm:text-5xl text-[#e85a34] leading-snug mt-1">
              ما همه چیز را به نفع شما متحول می‌کنیم!
            </h2>

            <div className="mt-6">
              <h3 className="text-lg font-extrabold tracking-wide text-[#15152b]">
                MOHAMMADREZA ARJMAND
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                Founder & Lead Developer at Kamand Studio
              </p>
            </div>

            <p className="text-slate-600 text-sm sm:text-base leading-8 mt-5">
              من <strong>محمدرضا ارجمند</strong> هستم؛ برنامه‌نویس، طراح وب‌سایت،
              توسعه‌دهنده اپلیکیشن و فعال در حوزه تولید محتوا، تصویربرداری و عکاسی
              تبلیغاتی. در طول سال‌های فعالیت، افتخار همکاری با سازمان‌ها و
              ارگان‌های بزرگی همچون <strong>وزارت آموزش و پرورش</strong>،{" "}
              <strong>نوسازی مدارس</strong>، <strong>استانداری فارس</strong> و{" "}
              <strong>گمرک</strong> و همچنین جمعی از پزشکان برجسته از جمله{" "}
              <strong>دکتر وزیری (متخصص قلب)</strong>،{" "}
              <strong>دکتر شریفی</strong>، <strong>دکتر نیازی</strong> و{" "}
              <strong>دکتر توکلی‌نیا</strong> را داشته‌ام. باور ما در کمند استودیو
              خلق اثری ماندگار و نتیجه‌محور برای رشد واقعی کسب‌وکار شماست.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== 7. TEAM SECTION (DARK NAVY + MOSAIC GRID) ==================== */}
      <section
        id="team"
        className="relative overflow-hidden bg-[#0a0a2a] pt-32 pb-40 text-white sm:pt-40"
      >
        <OrganicWave solidColor="#ffffff" position="top" variant="team-top" className="h-28 sm:h-40 z-10" />

        <div dir="ltr" className="relative z-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div dir="rtl" className="lg:col-span-5 text-right">
            <h2 className="font-hand text-4xl sm:text-5xl text-white leading-snug">
              با هم برای
              <br />
              <span className="text-[#e85a34]">تحقق رویاهای دیجیتال شما</span>
            </h2>
            <p className="text-white/70 text-sm sm:text-base leading-8 mt-5">
              ما در کمند استودیو یک تیم همدل و متخصص هستیم که در کنار برنامه‌نویسی
              و طراحی، روی سئو، استراتژی محتوا و تصویربرداری حرفه‌ای تمرکز داریم تا
              پروژه شما از ایده تا اجرا بی‌نقص پیش برود.
            </p>
            <button
              onClick={() => setConsultOpen(true)}
              className="mt-7 px-7 py-3 rounded-full bg-[#1632f5] hover:bg-blue-600 text-white text-sm font-bold shadow-[0_10px_30px_rgba(22,50,245,0.45)] transition cursor-pointer"
            >
              همکاری با تیم کمند
            </button>
          </div>

          {/* گرید عکس‌های هم‌تیمی‌ها (شامل محمدرضا ارجمند و سید دانیال معلی) */}
          <div dir="ltr" className="lg:col-span-7 grid h-[245px] grid-cols-3 grid-rows-2 gap-3 sm:h-[420px] sm:grid-cols-6 sm:grid-rows-5 sm:gap-3 max-w-[650px] mx-auto w-full">
            {TEAM_MEMBERS.map((member, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.045, y: -3 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={"relative min-h-0 overflow-hidden rounded-2xl border border-white/15 bg-[#11104c] shadow-xl " + TEAM_TILE_POSITIONS[idx]}
              >
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className={"absolute inset-0 h-full w-full object-cover " + (idx === 0 ? "object-[center_30%]" : "object-center")}
                  />
                ) : (
                  <div
                    className={"absolute inset-0 bg-gradient-to-br " + member.color + " flex items-center justify-center text-3xl font-black text-white/90"}
                  >
                    {member.initials}
                  </div>
                )}
                <div dir="rtl" className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070720]/95 via-[#070720]/55 to-transparent px-2 pb-2 pt-8 text-right">
                  <h4 className="truncate text-[10px] font-bold text-white sm:text-xs">{member.name}</h4>
                  <p className="mt-0.5 hidden truncate text-[9px] text-blue-200 sm:block">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <OrganicWave solidColor="#ffffff" position="bottom" variant="navy-bottom" className="h-28 sm:h-40 z-10" />
      </section>

      {/* ==================== 8. CONTENT & RESOURCES ("جهش" STYLE) ==================== */}
      <section id="academy" className="max-w-7xl mx-auto px-4 pt-10 pb-8 text-center sm:pt-14 sm:pb-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-hand text-7xl font-bold leading-tight text-[#070720] sm:text-8xl">
            جهش
          </h2>
          <p className="mt-3 text-base text-slate-700 sm:text-xl">
            Your Guide in the Digital World
            <br />
            Powered by <strong className="text-[#15152b]">KAMAND STUDIO</strong>
          </p>
          <p className="mt-6 text-sm leading-8 text-slate-600 sm:text-base">
            در جهش، قدم‌به‌قدم با مسیر رشد و تحول دیجیتال شما همراه می‌شویم؛
            تجربه‌ها، دانش و ایده‌هایی برای ساختن آینده‌ای روشن‌تر در دنیای دیجیتال.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
          {[
            {
              icon: CalendarDays,
              en: "Events",
              fa: "رویدادها: تجربه‌های زنده، دانش بی‌پایان",
              href: "https://instagram.com/m.reza_arjmand",
            },
            {
              icon: FileDown,
              en: "Whitepapers",
              fa: "دانش‌نامه‌ها: راهنمای حرفه‌ای‌ها",
              href: "https://cafebazaar.ir/developer/251411626229",
            },
            {
              icon: Radio,
              en: "BroadCasts",
              fa: "برادکست: کشف، یادگیری و الهام",
              href: "#portfolio",
            },
            {
              icon: Newspaper,
              en: "Articles",
              fa: "مقالات: دریچه‌ای به دانایی",
              href: "#contact",
            },
          ].map((box, i) => (
            <a
              key={i}
              href={box.href}
              target={box.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group flex flex-col items-center px-3 py-7 text-center transition duration-300 hover:-translate-y-1"
            >
              <box.icon className="h-12 w-12 text-[#070720] transition-colors duration-300 group-hover:text-[#e85a34]" />
              <div className="mt-4 text-lg font-bold text-[#15152b] transition-colors duration-300 group-hover:text-[#1632f5]">
                {box.en}
              </div>
              <div className="mt-2 text-sm text-slate-600">{box.fa}</div>
              <ArrowUpRight className="mt-4 h-5 w-5 text-[#070720] transition-colors duration-300 group-hover:text-[#e85a34]" />
            </a>
          ))}
        </div>
      </section>

      {/* ==================== 9. FOOTER WITH TOP CENTER LOGO NOTCH ==================== */}
      <footer
        id="contact"
        className="relative isolate mt-10 overflow-hidden bg-[#070720] pt-36 pb-36 text-white"
      >
        <OrganicWave solidColor="#ffffff" position="top" variant="navy-top" className="h-32 sm:h-52 z-0" />
        {/* سکوی سفیدِ یکپارچه با موج؛ لوگو در دل این قسمت می‌نشیند. */}
        <svg aria-hidden="true" viewBox="0 0 440 150" preserveAspectRatio="none" className="pointer-events-none absolute left-1/2 top-0 z-[1] h-[112px] w-[280px] -translate-x-1/2 sm:h-[150px] sm:w-[440px]">
          <path d="M0 0H440V15C440 37 414 43 374 46C323 50 326 78 293 95C263 111 177 111 147 95C114 78 117 50 66 46C26 43 0 37 0 15V0Z" fill="#fff" />
        </svg>
        <div className="absolute top-6 sm:top-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center">
          <img
            src={asset("/images/logo.png")}
            alt="کمند استودیو"
            className="h-14 sm:h-[68px] w-auto object-contain drop-shadow-sm"
          />
          <span aria-hidden="true" className="mt-1 h-3 w-3 rotate-45 rounded-[2px] border-2 border-[#e85a34] bg-white shadow-sm" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10 pt-8 text-right">
          <div className="md:col-span-2">
            <span className="font-hand text-3xl text-[#e85a34]">
              کمند استودیو
            </span>
            <p className="text-white/65 text-sm leading-8 mt-3 max-w-md">
              استودیو طراحی وب‌سایت، اپلیکیشن موبایل، عکاسی، تصویربرداری و تولید
              محتوای دیجیتال به مدیریت محمدرضا ارجمند. همراه مطمئن کسب‌وکارها و
              سازمان‌ها برای خلق تجربه‌ای متفاوت در دنیای آنلاین.
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a
                href="tel:09164573083"
                className="text-lg font-extrabold tracking-wider text-white hover:text-blue-400 transition"
                dir="ltr"
              >
                0916 457 3083
              </a>
              <a
                href="https://instagram.com/m.reza_arjmand"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#1632f5] flex items-center justify-center transition"
                title="اینستاگرام"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
              </a>
              <a
                href="https://cafebazaar.ir/developer/251411626229"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-600 flex items-center justify-center transition"
                title="صفحه کافه‌بازار"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm text-white mb-4">خدمات کمند</h4>
            <ul className="space-y-2.5 text-xs text-white/60">
              <li>طراحی وب‌سایت اختصاصی</li>
              <li>توسعه اپلیکیشن موبایل</li>
              <li>عکاسی و تصویربرداری تبلیغاتی</li>
              <li>تولید محتوای اینستاگرام و یوتیوب</li>
              <li>سئو و بهینه‌سازی سایت</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm text-white mb-4">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-xs text-white/60">
              <li>
                <a href="#portfolio" className="hover:text-white transition">
                  نمونه‌کارها
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition">
                  درباره محمدرضا ارجمند
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-white transition">
                  معرفی تیم
                </a>
              </li>
              <li>
                <button
                  onClick={() => setConsultOpen(true)}
                  className="hover:text-white transition cursor-pointer"
                >
                  ثبت درخواست مشاوره
                </button>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      {/* ==================== BOTTOM STICKY FLOATING BAR (WEBSIMA STYLE) ==================== */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-3xl bg-[#0e0e32]/95 backdrop-blur-md border border-white/15 rounded-full px-4 py-2.5 shadow-2xl flex items-center justify-between text-white">
        <div className="flex items-center gap-3">
          <img
            src={asset("/images/me.jpg")}
            alt="پشتیبانی کمند"
            className="w-10 h-10 rounded-full object-cover border-2 border-[#e85a34]"
          />
          <div className="hidden sm:block text-right">
            <p className="text-xs font-bold">به راهنمایی نیاز دارید؟</p>
            <p className="text-[10px] text-white/60">مشاوره مستقیم با محمدرضا ارجمند</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:09164573083"
            className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-1.5 transition"
            dir="ltr"
          >
            <Phone className="w-3.5 h-3.5 text-blue-400" />
            09164573083
          </a>
          <button
            onClick={() => setConsultOpen(true)}
            className="px-4 py-2 rounded-full bg-[#1632f5] hover:bg-blue-600 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            ثبت درخواست مشاوره
          </button>
        </div>
      </div>

      {/* ==================== PROJECT PREVIEW MODAL ==================== */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full p-6 text-right relative shadow-2xl"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 left-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>

              <span className="text-xs font-bold text-[#1632f5]">
                {selectedProject.subtitle}
              </span>
              <h3 className="text-xl font-bold text-[#15152b] mt-1">
                {selectedProject.title}
              </h3>

              {selectedProject.image && (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-56 object-cover object-top rounded-2xl mt-4 border border-slate-100"
                />
              )}

              <p className="text-slate-600 text-sm leading-7 mt-4">
                {selectedProject.description}
              </p>

              <div className="flex items-center gap-3 mt-6">
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#1632f5] text-white text-xs font-bold flex items-center gap-2"
                  >
                    مشاهده در کافه‌بازار
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={() => {
                    setSelectedProject(null);
                    setConsultOpen(true);
                  }}
                  className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
                >
                  سفارش پروژه مشابه
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== SIMPLE CONSULTATION MODAL ==================== */}
      <AnimatePresence>
        {consultOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setConsultOpen(false);
              setFormSent(false);
            }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-md w-full p-6 text-right relative shadow-2xl"
            >
              <button
                onClick={() => {
                  setConsultOpen(false);
                  setFormSent(false);
                }}
                className="absolute top-4 left-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>

              {formSent ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
                  <h3 className="text-lg font-bold mt-3">درخواست شما ثبت شد</h3>
                  <p className="text-sm text-slate-500 mt-2">
                    به‌زودی با شما تماس می‌گیریم. برای ارتباط سریع‌تر می‌توانید با
                    شماره ۰۹۱۶۴۵۷۳۰۸۳ تماس بگیرید.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 text-[#e85a34]">
                    <Sparkles className="w-5 h-5" />
                    <span className="font-hand text-2xl">مشاوره رایگان پروژه</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    مشخصات خود را وارد کنید تا برای شروع همکاری با شما تماس بگیریم.
                  </p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFormSent(true);
                    }}
                    className="space-y-3 mt-5"
                  >
                    <input
                      required
                      type="text"
                      placeholder="نام و نام خانوادگی"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1632f5]"
                    />
                    <input
                      required
                      type="tel"
                      placeholder="شماره تماس"
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1632f5]"
                    />
                    <select className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#1632f5]">
                      <option>طراحی وب‌سایت</option>
                      <option>طراحی اپلیکیشن موبایل</option>
                      <option>عکاسی، تصویربرداری و تولید محتوا</option>
                      <option>طراحی گرافیک و برندینگ</option>
                    </select>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-2xl bg-[#1632f5] hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      ارسال درخواست
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
