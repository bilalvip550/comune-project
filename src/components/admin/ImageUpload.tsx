"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Upload, X } from "lucide-react";
// Removed unused import
import { Button } from "@/components/ui/button";
import { getPublicUrl } from "@/lib/utils";

interface ImageUploadProps {
  bucket: string;
  value?: string | null;
  onChange: (path: string | null) => void;
}

export function ImageUpload({ bucket, value, onChange }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("bucket", bucket);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      
      onChange(data.path);
    } catch (err) {
      setError(err instanceof Error ? err.message : "فشل الرفع");
    } finally {
      setUploading(false);
    }
  }

  const previewUrl = value ? getPublicUrl(bucket, value) : null;

  return (
    <div>
      {previewUrl ? (
        <div className="relative mb-3 h-40 w-full overflow-hidden rounded-md">
          <Image src={previewUrl} alt="Preview" fill className="object-cover" />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute left-2 top-2 rounded-full bg-red-600 p-1 text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div
          className="mb-3 flex h-40 cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-gray-200 bg-gray-50 hover:border-green"
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="mb-2 h-8 w-8 text-gray-400" />
          <p className="text-sm text-gray-500">اضغط لرفع صورة</p>
        </div>
      )}
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
      {!previewUrl && (
        <Button type="button" variant="outline" size="sm" disabled={uploading} onClick={() => inputRef.current?.click()}>
          {uploading ? "جاري الرفع..." : "اختر صورة"}
        </Button>
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
