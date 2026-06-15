import Link from "next/link";
import { DEFAULT_CITY_STATS } from "@/lib/constants";

interface HeroSectionProps {
  settings?: Record<string, string>;
}

export function HeroSection({ settings = {} }: HeroSectionProps) {
  const stats = {
    population: settings.population ?? DEFAULT_CITY_STATS.population,
    council_members: settings.council_members ?? DEFAULT_CITY_STATS.council_members,
    founded: settings.founded ?? DEFAULT_CITY_STATS.founded,
    altitude: settings.altitude ?? DEFAULT_CITY_STATS.altitude,
    province: settings.province ?? DEFAULT_CITY_STATS.province,
  };

  return (
    <section className="bg-gradient-to-bl from-green-dark to-green py-16 md:py-24">
      <div className="container-main grid items-center gap-12 lg:grid-cols-2">
        <div className="text-white">
          <p className="mb-3 text-sm font-semibold text-gold-light">
            الموقع الرسمي — Fkih Ben Salah
          </p>
          <h1 className="mb-4 text-3xl font-black leading-tight md:text-5xl">
            جماعة الفقيه بن صالح
            <br />
            <span className="text-gold-light">في خدمة المواطن</span>
          </h1>
          <p className="mb-8 max-w-lg text-base leading-relaxed text-white/80">
            نعمل على تطوير مدينتنا وتقديم أفضل الخدمات الإدارية والاجتماعية
            لمواطنينا الكرام. اكتشف خدماتنا الإلكترونية وتابع آخر المستجدات.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              الخدمات الإلكترونية
            </Link>
            <Link href="/news" className="btn-outline">
              آخر الأخبار
            </Link>
          </div>
        </div>

        <div className="rounded-md border border-white/20 bg-white/10 p-6 backdrop-blur-md">
          <h2 className="mb-4 text-lg font-bold text-white">بيانات المدينة</h2>
          <dl className="grid grid-cols-2 gap-4">
            {[
              { label: "عدد السكان", value: stats.population, icon: "👥" },
              { label: "أعضاء المجلس", value: stats.council_members, icon: "🏛️" },
              { label: "سنة التأسيس", value: stats.founded, icon: "📅" },
              { label: "الارتفاع", value: `${stats.altitude}م`, icon: "⛰️" },
              { label: "الإقليم", value: stats.province, icon: "📍", colSpan: true },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-md bg-white/10 p-4 ${item.colSpan ? "col-span-2" : ""}`}
              >
                <dt className="mb-1 flex items-center gap-1 text-xs text-white/60">
                  <span>{item.icon}</span> {item.label}
                </dt>
                <dd className="text-xl font-bold text-gold-light">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
