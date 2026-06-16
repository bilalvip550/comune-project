"use client";

import Link from "next/link";
import { DEFAULT_CITY_STATS } from "@/lib/constants";
import { useLanguage } from "@/components/LanguageContext";

interface HeroSectionProps {
  settings?: Record<string, string>;
}

export function HeroSection({ settings = {} }: HeroSectionProps) {
  const { t } = useLanguage();
  const stats = {
    population: settings.population ?? DEFAULT_CITY_STATS.population,
    council_members: settings.council_members ?? DEFAULT_CITY_STATS.council_members,
    founded: settings.founded ?? DEFAULT_CITY_STATS.founded,
    altitude: settings.altitude ?? DEFAULT_CITY_STATS.altitude,
    province: settings.province ?? DEFAULT_CITY_STATS.province,
  };

  return (
    <section 
      className="relative py-16 md:py-24 bg-cover bg-center"
      style={{ backgroundImage: "url('/Fkih-Ben-Salah.jpg')" }}
    >
      <div className="absolute inset-0 bg-green-dark/75"></div>
      <div className="container-main relative z-10 grid items-center gap-12 lg:grid-cols-2">
        <div className="text-white">
          <p className="mb-3 text-sm font-semibold text-gold-light">
            {t("header.portal")} — Fkih Ben Salah
          </p>
          <h1 className="mb-4 text-3xl font-black leading-tight md:text-5xl">
            {t("header.city_name")}
            <br />
            <span className="text-gold-light">{t("hero.subtitle")}</span>
          </h1>
          <p className="mb-8 max-w-lg text-base leading-relaxed text-white/80">
            {t("hero.desc")}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/services" className="btn-primary">
              {t("hero.eservices")}
            </Link>
            <Link href="/news" className="btn-outline">
              {t("hero.latest_news")}
            </Link>
          </div>
        </div>

        <div className="rounded-md border border-white/20 bg-white/10 p-6 backdrop-blur-md">
          <h2 className="mb-4 text-lg font-bold text-white">{t("stats.title")}</h2>
          <dl className="grid grid-cols-2 gap-4">
            {[
              { label: t("stats.population"), value: stats.population, icon: "👥" },
              { label: t("stats.council"), value: stats.council_members, icon: "🏛️" },
              { label: t("stats.founded"), value: stats.founded, icon: "📅" },
              { label: t("stats.altitude"), value: `${stats.altitude}m`, icon: "⛰️" },
              { label: t("stats.province"), value: stats.province, icon: "📍", colSpan: true },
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
