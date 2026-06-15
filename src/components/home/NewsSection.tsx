import Link from "next/link";
import Image from "next/image";
import type { News } from "@/lib/db/types";
import { NEWS_CATEGORIES } from "@/lib/constants";
import { formatDate, getPublicUrl, truncate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface NewsSectionProps {
  news: News[];
}

function NewsCover({ article }: { article: News }) {
  const url = article.cover_image
    ? getPublicUrl("news-covers", article.cover_image)
    : null;

  if (url) {
    return (
      <Image
        src={url}
        alt={article.title_ar}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-light to-green/20 text-4xl">
      📰
    </div>
  );
}

export function NewsSection({ news }: NewsSectionProps) {
  const mainNews = news.slice(0, 3);
  const sidebarNews = news.slice(3, 8);

  if (news.length === 0) {
    return (
      <section className="bg-gray-50 py-16">
        <div className="container-main text-center text-gray-500">
          <p>لا توجد أخبار متاحة حالياً</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-50 py-16">
      <div className="container-main">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="section-title">آخر المستجدات</h2>
          <Link href="/news" className="text-sm font-semibold text-green hover:underline">
            المزيد من الأخبار ←
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {mainNews.map((article) => (
              <Link
                key={article.id}
                href={`/news/${article.slug}`}
                className="group flex gap-4 card-sharp overflow-hidden transition-shadow hover:shadow-md"
              >
                <div className="relative h-24 w-32 shrink-0 overflow-hidden md:h-28 md:w-40">
                  <NewsCover article={article} />
                </div>
                <div className="flex flex-1 flex-col justify-center py-3 pl-3">
                  <Badge variant="secondary" className="mb-2 w-fit text-xs">
                    {NEWS_CATEGORIES[article.category]?.ar ?? article.category}
                  </Badge>
                  <h3 className="mb-1 text-sm font-bold text-gray-900 group-hover:text-green md:text-base">
                    {truncate(article.title_ar, 80)}
                  </h3>
                  <time className="text-xs text-gray-400">
                    {formatDate(article.published_at)}
                  </time>
                </div>
              </Link>
            ))}
          </div>

          <div className="card-sharp p-4">
            <h3 className="mb-4 border-b border-gray-100 pb-2 text-sm font-bold text-green-dark">
              أخبار سريعة
            </h3>
            <ul className="space-y-3">
              {sidebarNews.map((article) => (
                <li key={article.id}>
                  <Link
                    href={`/news/${article.slug}`}
                    className="group block"
                  >
                    <p className="text-sm font-semibold text-gray-800 group-hover:text-green">
                      {truncate(article.title_ar, 60)}
                    </p>
                    <time className="text-xs text-gray-400">
                      {formatDate(article.published_at)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
