import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getNewsList } from "@/lib/db/queries";
import { NewsCard } from "@/components/news/NewsCard";
import { CategoryFilter } from "@/components/news/CategoryFilter";
import { getCategoryFromParams } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "الأخبار",
};

interface Props {
  searchParams: { category?: string; page?: string };
}

export default async function NewsPage({ searchParams }: Props) {
  const category = getCategoryFromParams(searchParams.category);
  const page = parseInt(searchParams.page ?? "1", 10);
  const { news, total } = await getNewsList({ category, page, perPage: 12 });
  const totalPages = Math.ceil(total / 12);

  return (
    <div className="py-12">
      <div className="container-main">
        <nav className="mb-4 text-sm text-gray-500">
          <Link href="/" className="hover:text-green">الرئيسية</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">الأخبار</span>
        </nav>
        <h1 className="section-title mb-8">الأخبار والمستجدات</h1>

        <Suspense fallback={<Skeleton className="mb-8 h-10 w-full" />}>
          <CategoryFilter />
        </Suspense>

        {news.length === 0 ? (
          <p className="py-16 text-center text-gray-500">لا توجد أخبار متاحة</p>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {news.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
            {totalPages > 1 && (
              <div className="mt-10 flex justify-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Link
                    key={p}
                    href={`/news?${category ? `category=${category}&` : ""}page=${p}`}
                    className={`rounded-md px-4 py-2 text-sm font-semibold ${
                      p === page ? "bg-green text-white" : "bg-gray-100 text-gray-600 hover:bg-green-light"
                    }`}
                  >
                    {p}
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
