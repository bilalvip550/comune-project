"use client";

import Link from "next/link";
import { useAnnouncements } from "@/hooks/useAnnouncements";

export function NewsTicker() {
  const { announcements, isLoading } = useAnnouncements();

  if (isLoading || announcements.length === 0) {
    return null;
  }

  const items = [...announcements, ...announcements];

  return (
    <div className="ticker-wrap overflow-hidden bg-green py-2">
      <div className="container-main flex items-center gap-4">
        <span className="shrink-0 rounded-md bg-gold px-3 py-1 text-xs font-bold text-white">
          أخبار عاجلة
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="ticker-content flex animate-ticker gap-12 whitespace-nowrap">
            {items.map((item, i) => (
              <span key={`${item.id}-${i}`} className="inline-flex items-center gap-2 text-sm text-white">
                {item.link ? (
                  <Link href={item.link} className="hover:underline">
                    {item.text_ar}
                  </Link>
                ) : (
                  item.text_ar
                )}
                <span className="text-gold">●</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
