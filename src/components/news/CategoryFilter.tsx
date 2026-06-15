"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { NEWS_CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function CategoryFilter() {
  const searchParams = useSearchParams();
  const current = searchParams.get("category") ?? "all";

  const tabs = [
    { key: "all", label: "الكل" },
    ...Object.entries(NEWS_CATEGORIES).map(([key, val]) => ({
      key,
      label: val.ar,
    })),
  ];

  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <Link
          key={tab.key}
          href={tab.key === "all" ? "/news" : `/news?category=${tab.key}`}
          className={cn(
            "rounded-md px-4 py-2 text-sm font-semibold transition-colors",
            current === tab.key
              ? "bg-green text-white"
              : "bg-gray-100 text-gray-600 hover:bg-green-light hover:text-green-dark"
          )}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}
