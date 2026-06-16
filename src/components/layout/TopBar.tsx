"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { getHijriDate, getGregorianDate } from "@/lib/utils";
import { EXTERNAL_LINKS } from "@/lib/constants";
import { useLanguage } from "@/components/LanguageContext";

export function TopBar() {
  const [hijriDate, setHijriDate] = useState("");
  const [gregorianDate, setGregorianDate] = useState("");
  const { language, toggleLanguage, t, isRtl } = useLanguage();

  useEffect(() => {
    setHijriDate(getHijriDate());
    setGregorianDate(getGregorianDate());
  }, []);

  return (
    <div className="hidden border-b-2 border-gold bg-green-dark sm:block">
      <div className="container-main flex items-center justify-between py-2 text-xs text-white/80">
        <div className="flex items-center gap-4">
          {hijriDate && (
            <span className="flex items-center gap-1.5" dir="rtl">
              <span aria-hidden="true">🌙</span>
              <span>{hijriDate}</span>
            </span>
          )}
          {gregorianDate && (
            <span className="flex items-center gap-1.5" dir="rtl">
              <span aria-hidden="true">📅</span>
              <span>{gregorianDate}</span>
            </span>
          )}
        </div>
        <div className="flex items-center gap-4">
          <Link
            href={EXTERNAL_LINKS.interior.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            {t("top.interior")}
          </Link>
          <span className="text-white/30">|</span>
          <Link
            href={EXTERNAL_LINKS.communes.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            {t("top.communes")}
          </Link>
          <span className="text-white/30">|</span>
          <button
            type="button"
            onClick={toggleLanguage}
            className="rounded border border-white/30 px-2 py-0.5 text-xs font-semibold transition-colors hover:bg-white/10"
            aria-label={isRtl ? "Switch to French" : "التبديل للعربية"}
          >
            {language === "ar" ? "FR" : "عربي"}
          </button>
        </div>
      </div>
    </div>
  );
}
