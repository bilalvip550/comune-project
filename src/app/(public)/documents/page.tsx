"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Download } from "lucide-react";
import type { Document, DocumentType } from "@/lib/db/types";
import { DOCUMENT_TYPES } from "@/lib/constants";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [type, setType] = useState<DocumentType | "all">("all");
  const [year, setYear] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (type !== "all") params.set("type", type);
        if (year !== "all") params.set("year", year);
        const res = await fetch(`/api/documents?${params.toString()}`);
        const data = await res.json();
        setDocuments(data.documents ?? []);
      } catch {
        setDocuments([]);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [type, year]);

  const years = Array.from(new Set(documents.map((d) => d.year))).sort((a, b) => b - a);

  async function handleDownload(doc: Document) {
    try {
      await fetch("/api/documents/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: doc.id }),
      });
    } catch {
      // continue
    }
    window.open(doc.file_url, "_blank");
  }

  function formatSize(bytes: number | null) {
    if (!bytes) return "—";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  return (
    <div className="py-12">
      <div className="container-main">
        <nav className="mb-4 text-sm text-gray-500">
          <Link href="/" className="hover:text-green">الرئيسية</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">الوثائق الرسمية</span>
        </nav>
        <h1 className="section-title mb-8">الوثائق الرسمية</h1>

        <div className="mb-8 flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setType("all")}
              className={cn(
                "rounded-md px-4 py-2 text-sm font-semibold",
                type === "all" ? "bg-green text-white" : "bg-gray-100 text-gray-600"
              )}
            >
              الكل
            </button>
            {Object.entries(DOCUMENT_TYPES).map(([key, val]) => (
              <button
                key={key}
                type="button"
                onClick={() => setType(key as DocumentType)}
                className={cn(
                  "rounded-md px-4 py-2 text-sm font-semibold",
                  type === key ? "bg-green text-white" : "bg-gray-100 text-gray-600"
                )}
              >
                {val.icon} {val.ar}
              </button>
            ))}
          </div>
          <Select value={year} onChange={(e) => setYear(e.target.value)} className="w-32">
            <option value="all">كل السنوات</option>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </Select>
        </div>

        {loading ? (
          <p className="py-16 text-center text-gray-400">جاري التحميل...</p>
        ) : documents.length === 0 ? (
          <p className="py-16 text-center text-gray-500">لا توجد وثائق</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {documents.map((doc) => (
              <article key={doc.id} className="card-sharp p-5">
                <div className="mb-3 text-3xl">{DOCUMENT_TYPES[doc.type]?.icon ?? "📄"}</div>
                <h3 className="mb-1 font-bold text-gray-900">{doc.title_ar}</h3>
                <p className="mb-3 text-xs text-gray-400">
                  {doc.year} · {formatSize(doc.file_size)} · {doc.downloads} تحميل
                </p>
                <button
                  type="button"
                  onClick={() => handleDownload(doc)}
                  className="flex items-center gap-2 text-sm font-semibold text-green hover:underline"
                >
                  <Download className="h-4 w-4" />
                  تحميل
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
