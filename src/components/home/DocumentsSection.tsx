"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import type { Document } from "@/lib/db/types";
import { DOCUMENT_TYPES } from "@/lib/constants";

interface DocumentsSectionProps {
  documents: Document[];
}

export function DocumentsSection({ documents }: DocumentsSectionProps) {
  async function handleDownload(doc: Document) {
    try {
      await fetch("/api/documents/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: doc.id }),
      });
    } catch {
      // continue to open file
    }
    window.open(doc.file_url, "_blank");
  }

  if (documents.length === 0) {
    return (
      <section className="bg-gray-50 py-16">
        <div className="container-main text-center text-gray-500">
          <p>لا توجد وثائق متاحة حالياً</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-50 py-16">
      <div className="container-main">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="section-title">الوثائق الرسمية</h2>
          <Link href="/documents" className="text-sm font-semibold text-green hover:underline">
            جميع الوثائق ←
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => handleDownload(doc)}
              className="group flex items-center gap-4 card-sharp p-5 text-right transition-all hover:border-green hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gold-light text-2xl">
                {DOCUMENT_TYPES[doc.type]?.icon ?? "📄"}
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-green">
                  {doc.title_ar}
                </h3>
                <p className="text-xs text-gray-400">{doc.year}</p>
              </div>
              <Download className="h-5 w-5 shrink-0 text-gray-300 group-hover:text-green" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
