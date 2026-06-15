import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import {
  getNewsBySlug,
  getRelatedNews,
  incrementNewsViews,
} from "@/lib/db/queries";
import { NEWS_CATEGORIES } from "@/lib/constants";
import { formatDate, getPublicUrl, truncate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getNewsBySlug(params.slug);
  if (!article) return { title: "مقال غير موجود" };
  return {
    title: article.title_ar,
    description: article.excerpt_ar ?? truncate(article.body_ar, 160),
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const article = await getNewsBySlug(params.slug);
  if (!article) notFound();

  await incrementNewsViews(article.id);
  const related = await getRelatedNews(article.category, article.id);

  const coverUrl = article.cover_image
    ? getPublicUrl("news-covers", article.cover_image)
    : null;

  return (
    <div className="py-12">
      <div className="container-main">
        <nav className="mb-6 text-sm text-gray-500">
          <Link href="/" className="hover:text-green">الرئيسية</Link>
          <span className="mx-2">/</span>
          <Link href="/news" className="hover:text-green">الأخبار</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{truncate(article.title_ar, 40)}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-3">
          <article className="lg:col-span-2">
            {coverUrl && (
              <div className="relative mb-6 h-64 overflow-hidden rounded-md md:h-96">
                <Image src={coverUrl} alt={article.title_ar} fill className="object-cover" priority />
              </div>
            )}
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <Badge variant="secondary">
                {NEWS_CATEGORIES[article.category]?.ar}
              </Badge>
              <time className="text-sm text-gray-400">{formatDate(article.published_at)}</time>
              {article.author && (
                <span className="text-sm text-gray-400">✍️ {article.author}</span>
              )}
            </div>
            <h1 className="mb-6 text-2xl font-black text-green-dark md:text-4xl">
              {article.title_ar}
            </h1>
            <div className="prose prose-green max-w-none text-gray-700 leading-relaxed">
              <ReactMarkdown>{article.body_ar}</ReactMarkdown>
            </div>
          </article>

          <aside>
            <div className="card-sharp p-5">
              <h2 className="mb-4 border-b border-gray-100 pb-2 font-bold text-green-dark">
                أخبار ذات صلة
              </h2>
              {related.length === 0 ? (
                <p className="text-sm text-gray-400">لا توجد أخبار ذات صلة</p>
              ) : (
                <ul className="space-y-4">
                  {related.map((item) => (
                    <li key={item.id}>
                      <Link href={`/news/${item.slug}`} className="group block">
                        <p className="text-sm font-semibold group-hover:text-green">
                          {truncate(item.title_ar, 60)}
                        </p>
                        <time className="text-xs text-gray-400">
                          {formatDate(item.published_at)}
                        </time>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
