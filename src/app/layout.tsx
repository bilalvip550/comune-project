import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageContext";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "600", "700", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "جماعة الفقيه بن صالح | Commune de Fkih Ben Salah",
    template: "%s | جماعة الفقيه بن صالح",
  },
  description:
    "الموقع الرسمي لجماعة الفقيه بن صالح — جهة بني ملال خنيفرة. أخبار، خدمات إلكترونية، مشاريع تنموية، وثائق رسمية.",
  keywords: ["الفقيه بن صالح", "جماعة", "المغرب", "Fkih Ben Salah", "commune"],
  openGraph: {
    title: "جماعة الفقيه بن صالح",
    description: "الموقع الرسمي لجماعة الفقيه بن صالح",
    locale: "ar_MA",
    type: "website",
    siteName: "جماعة الفقيه بن صالح",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${cairo.variable} font-cairo antialiased`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
