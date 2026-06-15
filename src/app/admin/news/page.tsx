import Link from "next/link";
import { getAllNewsAdmin } from "@/lib/db/queries";
import { NEWS_CATEGORIES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function AdminNewsPage() {
  const news = await getAllNewsAdmin();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-green-dark">إدارة الأخبار</h1>
        <Button asChild>
          <Link href="/admin/news/edit/new">+ مقال جديد</Link>
        </Button>
      </div>

      <div className="card-sharp overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-right font-semibold text-gray-600">العنوان</th>
              <th className="p-3 text-right font-semibold text-gray-600">الفئة</th>
              <th className="p-3 text-right font-semibold text-gray-600">التاريخ</th>
              <th className="p-3 text-right font-semibold text-gray-600">الحالة</th>
              <th className="p-3 text-right font-semibold text-gray-600">المشاهدات</th>
            </tr>
          </thead>
          <tbody>
            {news.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-gray-400">لا توجد أخبار</td>
              </tr>
            ) : (
              news.map((article) => (
                <tr key={article.id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="p-3">
                    <Link href={`/admin/news/edit/${article.id}`} className="font-semibold hover:text-green">
                      {article.title_ar}
                    </Link>
                  </td>
                  <td className="p-3">{NEWS_CATEGORIES[article.category]?.ar}</td>
                  <td className="p-3 text-gray-500">{formatDate(article.published_at)}</td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      <Badge variant={article.is_published ? "default" : "secondary"}>
                        {article.is_published ? "منشور" : "مسودة"}
                      </Badge>
                      {article.is_featured && <Badge variant="gold">مميز</Badge>}
                    </div>
                  </td>
                  <td className="p-3 text-gray-500">{article.views}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
