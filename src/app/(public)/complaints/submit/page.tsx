import type { Metadata } from "next";
import Link from "next/link";
import { ComplaintForm } from "@/components/complaints/ComplaintForm";

export const metadata: Metadata = {
  title: "تقديم شكاية",
};

export default function SubmitComplaintPage() {
  return (
    <div className="py-12">
      <div className="container-main max-w-2xl">
        <nav className="mb-4 text-sm text-gray-500">
          <Link href="/" className="hover:text-green">الرئيسية</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">تقديم شكاية</span>
        </nav>
        <h1 className="section-title mb-2">تقديم شكاية</h1>
        <p className="mb-8 text-gray-500">
          سجّل شكايتك وسنتابع معالجتها. ستحصل على رقم مرجع لمتابعة حالة الشكاية.
        </p>
        <ComplaintForm />
      </div>
    </div>
  );
}
