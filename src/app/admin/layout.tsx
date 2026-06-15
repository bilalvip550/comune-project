import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { Sidebar } from "@/components/admin/Sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let userEmail = "";
  const token = cookies().get("auth_token")?.value;
  if (token) {
    try {
      const secret = new TextEncoder().encode(
        process.env.JWT_SECRET || "supersecretjwtkey_change_in_production"
      );
      const { payload } = await jwtVerify(token, secret);
      userEmail = payload.email as string;
    } catch {}
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <header className="border-b border-gray-200 bg-white px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-sm font-semibold text-gray-500">لوحة الإدارة</h1>
            {userEmail && (
              <span className="text-sm text-gray-600">{userEmail}</span>
            )}
          </div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
