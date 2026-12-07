import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "کمند استودیو | طراحی وب‌سایت، اپلیکیشن و تولید محتوا — محمدرضا ارجمند",
  description:
    "استودیو خلاقیت و توسعه دیجیتال کمند به مدیریت محمدرضا ارجمند؛ طراحی وب‌سایت، اپلیکیشن موبایل، عکاسی، تصویربرداری و تولید محتوای حرفه‌ای.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="antialiased selection:bg-[#1632f5] selection:text-white">
        {children}
      </body>
    </html>
  );
}