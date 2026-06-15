"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { NEWS_CATEGORIES, type NewsCategory } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { ImageUpload } from "@/components/admin/ImageUpload";

interface Props {
  params: { id: string };
}

export default function AdminNewsEditorPage({ params }: Props) {
  const router = useRouter();
  const isNew = params.id === "new";

  const [titleAr, setTitleAr] = useState("");
  const [titleFr, setTitleFr] = useState("");
  const [bodyAr, setBodyAr] = useState("");
  const [category, setCategory] = useState<NewsCategory>("general");
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [tags, setTags] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [isFeatured, setIsFeatured] = useState(false);
  const [publishedAt, setPublishedAt] = useState("");
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isNew) {
      void (async () => {
        const res = await fetch(`/api/admin/news?id=${params.id}`);
        const { news: data } = await res.json();
        if (data) {
          setTitleAr(data.title_ar);
          setTitleFr(data.title_fr ?? "");
          setBodyAr(data.body_ar);
          setCategory(data.category);
          setCoverImage(data.cover_image);
          const parsedTags = typeof data.tags === "string" ? JSON.parse(data.tags) : data.tags;
          setTags(parsedTags?.join(", ") ?? "");
          setIsPublished(!!data.is_published);
          setIsFeatured(!!data.is_featured);
          setPublishedAt(data.published_at?.slice(0, 16) ?? "");
        }
      })();
    }
  }, [isNew, params.id]);

  async function save(publish = false) {
    setSaving(true);
    const payload = {
      id: isNew ? undefined : params.id,
      title_ar: titleAr,
      title_fr: titleFr || null,
      body_ar: bodyAr,
      category,
      cover_image: coverImage,
      tags: tags ? tags.split(",").map((t) => t.trim()) : null,
      is_published: publish || isPublished,
      is_featured: isFeatured,
      published_at: publishedAt || new Date().toISOString(),
    };

    const res = await fetch("/api/admin/news", {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      if (isNew) {
        router.push("/admin/news");
      } else {
        router.refresh();
      }
    }
    setSaving(false);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-2xl font-black text-green-dark">
        {isNew ? "مقال جديد" : "تعديل المقال"}
      </h1>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="title_ar">العنوان (عربي) *</Label>
          <Input id="title_ar" value={titleAr} onChange={(e) => setTitleAr(e.target.value)} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="title_fr">العنوان (فرنسي)</Label>
          <Input id="title_fr" value={titleFr} onChange={(e) => setTitleFr(e.target.value)} className="mt-1" />
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <Label>المحتوى (Markdown)</Label>
          <button type="button" onClick={() => setPreview(!preview)} className="text-sm text-green hover:underline">
            {preview ? "تحرير" : "معاينة"}
          </button>
        </div>
        {preview ? (
          <div className="prose min-h-[300px] rounded-md border border-gray-200 p-4">
            <ReactMarkdown>{bodyAr}</ReactMarkdown>
          </div>
        ) : (
          <Textarea value={bodyAr} onChange={(e) => setBodyAr(e.target.value)} rows={12} />
        )}
      </div>

      <div>
        <Label>صورة الغلاف</Label>
        <ImageUpload bucket="news-covers" value={coverImage} onChange={setCoverImage} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <Label htmlFor="category">الفئة</Label>
          <Select id="category" value={category} onChange={(e) => setCategory(e.target.value as NewsCategory)} className="mt-1">
            {Object.entries(NEWS_CATEGORIES).map(([key, val]) => (
              <option key={key} value={key}>{val.ar}</option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="tags">الوسوم (مفصولة بفاصلة)</Label>
          <Input id="tags" value={tags} onChange={(e) => setTags(e.target.value)} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="published_at">تاريخ النشر</Label>
          <Input id="published_at" type="datetime-local" value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)} className="mt-1" />
        </div>
      </div>

      <div className="flex gap-6">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} />
          منشور
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} />
          مميز
        </label>
      </div>

      <div className="flex gap-3">
        <Button onClick={() => save(false)} disabled={saving} variant="outline">
          {saving ? "جاري الحفظ..." : "حفظ"}
        </Button>
        <Button onClick={() => save(true)} disabled={saving}>
          {saving ? "جاري النشر..." : "حفظ ونشر"}
        </Button>
      </div>
    </div>
  );
}
