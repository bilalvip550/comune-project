"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  Users,
  FolderKanban,
  FileText,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/app/logo.png";

const NAV = [
  { href: "/admin/dashboard", label: "لوحة التحكم", icon: LayoutDashboard },
  { href: "/admin/news", label: "الأخبار", icon: Newspaper },
  { href: "/admin/members", label: "أعضاء المجلس", icon: Users },
  { href: "/admin/projects", label: "المشاريع", icon: FolderKanban },
  { href: "/admin/documents", label: "الوثائق", icon: FileText },
  { href: "/admin/complaints", label: "الشكايات", icon: MessageSquare },
  { href: "/admin/settings", label: "الإعدادات", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <aside className="flex w-64 shrink-0 flex-col bg-green-dark text-white">
      <div className="border-b border-white/10 p-6">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-green shadow-sm ring-2 ring-green/10">
            <Image src={logo} alt="شعار جماعة الفقيه بن صالح" className="h-5 w-5 object-contain" />
          </div>
          <div>
            <p className="text-sm font-bold">لوحة الإدارة</p>
            <p className="text-xs text-white/50">جماعة الفقيه بن صالح</p>
          </div>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold transition-colors",
              pathname.startsWith(href)
                ? "bg-green text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-white/10 p-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold text-white/70 transition-colors hover:bg-red-900/30 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
}
