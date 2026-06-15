import Link from "next/link";
import Image from "next/image";
import type { News } from "@/lib/db/types";
import { NEWS_CATEGORIES } from "@/lib/constants";
import { formatDate, getPublicUrl, truncate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface NewsCardProps {
  article: News;
  variant?: "horizontal" | "vertical";
}

export function NewsCard({ article, variant = "vertical" }: NewsCardProps) {
  const coverUrl = article.cover_image
    ? getPublicUrl("news-covers", article.cover_image)
    : null;

  if (variant === "horizontal") {
    return (
      <Link
        href={`/news/${article.slug}`}
        className="group flex gap-4 card-sharp overflow-hidden transition-shadow hover:shadow-md"
      >
        <div className="relative h-28 w-36 shrink-0 overflow-hidden">
          {coverUrl ? (
            <Image src={coverUrl} alt={article.title_ar} fill className="object-cover" sizes="144px" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-green-light text-3xl">📰</div>
          )}
        </div>
        <div className="flex flex-1 flex-col justify-center py-3">
          <Badge variant="secondary" className="mb-2 w-fit text-xs">
            {NEWS_CATEGORIES[article.category]?.ar}
          </Badge>
          <h3 className="mb-1 font-bold text-gray-900 group-hover:text-green">
            {truncate(article.title_ar, 80)}
          </h3>
          <time className="text-xs text-gray-400">{formatDate(article.published_at)}</time>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/news/${article.slug}`}
      className="group card-sharp overflow-hidden transition-shadow hover:shadow-md"
    >
      <div className="relative h-48 overflow-hidden">
        {coverUrl ? (
          <Image src={coverUrl} alt={article.title_ar} fill className="object-cover transition-transform group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" />
        ) : (
          <div className="flex h-full items-center justify-center bg-green-light text-5xl">📰</div>
        )}
      </div>
      <div className="p-4">
        <Badge variant="secondary" className="mb-2 text-xs">
          {NEWS_CATEGORIES[article.category]?.ar}
        </Badge>
        <h3 className="mb-2 font-bold text-gray-900 group-hover:text-green">
          {truncate(article.title_ar, 70)}
        </h3>
        {article.excerpt_ar && (
          <p className="mb-2 text-sm text-gray-500">{truncate(article.excerpt_ar, 100)}</p>
        )}
        <time className="text-xs text-gray-400">{formatDate(article.published_at)}</time>
      </div>
    </Link>
  );
}
