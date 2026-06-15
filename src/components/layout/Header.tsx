"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import logo from "@/app/logo.png";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
      <div className="container-main flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-green shadow-sm ring-2 ring-green/10">
            <Image src={logo} alt="شعار جماعة الفقيه بن صالح" className="h-8 w-8 object-contain" priority />
          </div>
          <div>
            <p className="text-base font-bold leading-tight text-green-dark">
              جماعة الفقيه بن صالح
            </p>
            <p className="text-xs text-gray-500">Commune de Fkih Ben Salah</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
          {NAV_ITEMS.map((item) =>
            "children" in item && item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-green-light hover:text-green-dark"
                >
                  {item.label}
                  <ChevronDown className="h-4 w-4" />
                </button>
                {openDropdown === item.label && (
                  <div className="absolute left-0 top-full z-50 min-w-[200px] rounded-md border border-gray-200 bg-white py-2 shadow-lg">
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
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-green-light hover:text-green-dark"
              >
                {item.label}
              </Link>
            )
          )}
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
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="border-b border-gray-100 last:border-0">
              <Link
                href={item.href}
                className="block py-3 text-sm font-semibold text-gray-800"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
              {"children" in item &&
                item.children?.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    className="block py-2 pr-4 text-sm text-gray-600"
                    onClick={() => setMobileOpen(false)}
                  >
                    — {child.label}
                  </Link>
                ))}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
