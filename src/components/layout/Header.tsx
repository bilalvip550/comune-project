"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import logo from "@/app/logo.png";
import { useLanguage } from "@/components/LanguageContext";
import type { TranslationKey } from "@/lib/i18n";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { t, isRtl } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="container-main flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-green shadow-sm ring-2 ring-green/10">
            <Image src={logo} alt="شعار جماعة الفقيه بن صالح" className="h-8 w-8 object-contain" priority />
          </div>
          <div>
            <p className="text-xs font-semibold text-green-dark/80">
              {t("header.portal")}
            </p>
            <p className="text-lg font-black text-green-dark">
              {t("header.city_name")}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
          {NAV_ITEMS.map((item) => {
            const navKey = `nav.${item.href === "/" ? "home" : item.href.slice(1).split(/[#?]/)[0] || "home"}` as TranslationKey;
            const translatedLabel = t(navKey) !== navKey ? t(navKey) : item.label;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 px-3 py-6 text-sm font-bold transition-colors hover:text-green-dark",
                    isActive ? "text-green-dark" : "text-gray-700"
                  )}
                >
                  {translatedLabel}
                  {"children" in item && <ChevronDown className="h-4 w-4" />}
                </Link>
                {"children" in item && (
                  <div className={cn(
                    "absolute top-full min-w-48 rounded-md border border-gray-100 bg-white p-2 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50",
                    isRtl ? "right-0" : "left-0"
                  )}>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-gray-700 transition-colors hover:bg-green-light hover:text-green-dark"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-gray-700 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-gray-100 bg-white lg:hidden",
          mobileOpen ? "max-h-screen" : "max-h-0"
        )}
      >
        <nav className="container-main py-4" aria-label="التنقل الجوال">
          {NAV_ITEMS.map((item) => {
            const navKey = `nav.${item.href === "/" ? "home" : item.href.slice(1).split(/[#?]/)[0] || "home"}` as TranslationKey;
            const translatedLabel = t(navKey) !== navKey ? t(navKey) : item.label;
            
            return (
              <div key={item.label} className="border-b border-gray-100 last:border-0">
                <Link
                  href={item.href}
                  className="block py-3 text-sm font-semibold text-gray-800"
                  onClick={() => setMobileOpen(false)}
                >
                  {translatedLabel}
                </Link>
                {"children" in item &&
                  item.children?.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={cn(
                        "block py-2 text-sm text-gray-600",
                        isRtl ? "pr-4" : "pl-4"
                      )}
                      onClick={() => setMobileOpen(false)}
                    >
                      — {child.label}
                    </Link>
                  ))}
              </div>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
