import type { DashboardStats } from "@/lib/db/types";
import { Newspaper, FolderKanban, MessageSquare, Users } from "lucide-react";

interface StatsCardsProps {
  stats: DashboardStats;
}

const cards = [
  { key: "published_news" as const, label: "الأخبار المنشورة", icon: Newspaper, color: "text-green bg-green-light" },
  { key: "active_projects" as const, label: "المشاريع الجارية", icon: FolderKanban, color: "text-blue-700 bg-blue-50" },
  { key: "pending_complaints" as const, label: "الشكايات المعلقة", icon: MessageSquare, color: "text-orange-700 bg-orange-50" },
  { key: "active_members" as const, label: "أعضاء المجلس النشطون", icon: Users, color: "text-purple-700 bg-purple-50" },
];

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ key, label, icon: Icon, color }) => (
        <div key={key} className="card-sharp p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">{label}</p>
              <p className="mt-1 text-3xl font-black text-gray-900">{stats[key]}</p>
            </div>
            <div className={`rounded-md p-3 ${color}`}>
              <Icon className="h-6 w-6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
