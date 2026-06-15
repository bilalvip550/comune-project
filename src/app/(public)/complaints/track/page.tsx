import type { Metadata } from "next";
import Link from "next/link";
import { TrackComplaint } from "@/components/complaints/TrackComplaint";

export const metadata: Metadata = {
  title: "متابعة شكاية",
};

export default function TrackComplaintPage() {
  return (
    <div className="py-12">
      <div className="container-main max-w-lg">
        <nav className="mb-4 text-sm text-gray-500">
          <Link href="/" className="hover:text-green">الرئيسية</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">متابعة شكاية</span>
        </nav>
        <h1 className="section-title mb-2">متابعة شكاية</h1>
        <p className="mb-8 text-gray-500">
          أدخل رقم المرجع ورقم الهاتف المستخدم عند تقديم الشكاية.
        </p>
        <TrackComplaint />
      </div>
    </div>
  );
}
