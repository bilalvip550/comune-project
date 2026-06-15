"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DOCUMENT_TYPES } from "@/lib/constants";
import type { DocumentType } from "@/lib/db/types";

import { createDocument, deleteDocument } from "./actions";

// ─── Delete Button ───────────────────────────────────────────────────────────
export function DeleteDocumentButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm("هل أنت متأكد من حذف هذه الوثيقة؟")) return;
    setLoading(true);
    await deleteDocument(id);
    setLoading(false);
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-xs text-red-500 hover:underline disabled:opacity-50"
    >
      {loading ? "جاري الحذف..." : "حذف"}
    </button>
  );
}

// ─── Add Document Modal ───────────────────────────────────────────────────────
export function AddDocumentButton() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title_ar: "",
    type: "budget" as DocumentType,
    year: new Date().getFullYear().toString(),
    is_public: true,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const file = fileRef.current?.files?.[0];
    if (!file) { setError("يرجى اختيار ملف"); return; }
    if (!form.title_ar.trim()) { setError("يرجى إدخال عنوان الوثيقة"); return; }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", "documents");

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) throw new Error("Upload failed");
      const { path } = await uploadRes.json();

      const res = await createDocument({
        title_ar: form.title_ar.trim(),
        type: form.type,
        year: parseInt(form.year),
        file_url: path,
        file_size: file.size,
        is_public: form.is_public,
      });

      if (res?.error) throw new Error(res.error);

      setOpen(false);
      setForm({ title_ar: "", type: "budget", year: new Date().getFullYear().toString(), is_public: true });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "حدث خطأ غير متوقع";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>+ وثيقة جديدة</Button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-black text-green-dark">إضافة وثيقة جديدة</h2>
              <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="doc-title">عنوان الوثيقة *</Label>
                <Input
                  id="doc-title"
                  value={form.title_ar}
                  onChange={(e) => setForm((f) => ({ ...f, title_ar: e.target.value }))}
                  placeholder="مثال: ميزانية 2024"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="doc-type">نوع الوثيقة *</Label>
                  <select
                    id="doc-type"
                    value={form.type}
                    onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as DocumentType }))}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {Object.entries(DOCUMENT_TYPES).map(([key, val]) => (
                      <option key={key} value={key}>{val.icon} {val.ar}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="doc-year">السنة *</Label>
                  <Input
                    id="doc-year"
                    type="number"
                    value={form.year}
                    onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                    min="2000"
                    max="2100"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="doc-file">الملف (PDF, Word, Excel) *</Label>
                <input
                  id="doc-file"
                  ref={fileRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.xls,.xlsx"
                  className="block w-full rounded-md border border-input px-3 py-2 text-sm file:mr-3 file:rounded file:border-0 file:bg-green file:px-3 file:py-1 file:text-xs file:text-white file:font-semibold cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  id="doc-public"
                  type="checkbox"
                  checked={form.is_public}
                  onChange={(e) => setForm((f) => ({ ...f, is_public: e.target.checked }))}
                  className="h-4 w-4 rounded border-gray-300 accent-green"
                />
                <Label htmlFor="doc-public">وثيقة عامة (مرئية للزوار)</Label>
              </div>

              {error && (
                <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>إلغاء</Button>
                <Button type="submit" disabled={loading} className="bg-green text-white hover:bg-green-dark">
                  {loading ? "جاري الرفع..." : "حفظ الوثيقة"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
