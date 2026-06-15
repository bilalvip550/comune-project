import Link from "next/link";
import {
  getDashboardStats,
  getRecentComplaints,
  getAllNewsAdmin,
} from "@/lib/db/queries";
import { StatsCards } from "@/components/admin/StatsCards";
import { COMPLAINT_STATUSES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

export default async function AdminDashboardPage() {
  const [stats, complaints, news] = await Promise.all([
    getDashboardStats(),
    getRecentComplaints(5),
    getAllNewsAdmin(),
  ]);

  const recentNews = news.slice(0, 5);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-black text-green-dark">لوحة التحكم</h1>
      <StatsCards stats={stats} />

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 font-bold text-gray-900">آخر الشكايات</h2>
          <div className="card-sharp overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-right font-semibold text-gray-600">المرجع</th>
                  <th className="p-3 text-right font-semibold text-gray-600">المواطن</th>
                  <th className="p-3 text-right font-semibold text-gray-600">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {complaints.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="p-6 text-center text-gray-400">لا توجد شكايات</td>
                  </tr>
                ) : (
                  complaints.map((c) => (
                    <tr key={c.id} className="border-t border-gray-100">
                      <td className="p-3 font-mono text-xs" dir="ltr">{c.reference}</td>
                      <td className="p-3">{c.full_name}</td>
                      <td className="p-3">
                        <Badge className={COMPLAINT_STATUSES[c.status].color}>
                          {COMPLAINT_STATUSES[c.status].ar}
                        </Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            <div className="border-t border-gray-100 p-3">
              <Link href="/admin/complaints" className="text-sm font-semibold text-green hover:underline">
                عرض جميع الشكايات ←
              </Link>
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-bold text-gray-900">آخر الأخبار</h2>
          <div className="card-sharp overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-right font-semibold text-gray-600">العنوان</th>
                  <th className="p-3 text-right font-semibold text-gray-600">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {recentNews.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="p-6 text-center text-gray-400">لا توجد أخبار</td>
                  </tr>
                ) : (
                  recentNews.map((n) => (
                    <tr key={n.id} className="border-t border-gray-100">
                      <td className="p-3">
                        <Link href={`/admin/news/edit/${n.id}`} className="hover:text-green">
                          {n.title_ar}
                        </Link>
                      </td>
                      <td className="p-3">
                        <Badge variant={n.is_published ? "default" : "secondary"}>
                          {n.is_published ? "منشور" : "مسودة"}
                        </Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            <div className="border-t border-gray-100 p-3">
              <Link href="/admin/news" className="text-sm font-semibold text-green hover:underline">
                إدارة الأخبار ←
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
