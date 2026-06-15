"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { COMPLAINT_CATEGORIES } from "@/lib/constants";
import { validateMoroccanPhone } from "@/lib/utils";
import { CheckCircle } from "lucide-react";

const schema = z.object({
  full_name: z.string().min(3, "الاسم مطلوب (3 أحرف على الأقل)"),
  phone: z.string().refine(validateMoroccanPhone, "رقم هاتف مغربي غير صالح"),
  email: z.string().email("بريد إلكتروني غير صالح").optional().or(z.literal("")),
  cin: z.string().optional(),
  category: z.string().min(1, "اختر الفئة"),
  subject: z.string().min(5, "الموضوع مطلوب").max(100, "100 حرف كحد أقصى"),
  description: z.string().min(30, "30 حرف على الأقل"),
  location: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function ComplaintForm() {
  const [step, setStep] = useState(1);
  const [reference, setReference] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { category: "other" },
  });

  const values = watch();

  async function nextStep() {
    const fields: (keyof FormData)[][] = [
      ["full_name", "phone", "email", "cin"],
      ["category", "subject", "description", "location"],
    ];
    const valid = await trigger(fields[step - 1]);
    if (valid) setStep((s) => s + 1);
  }

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error ?? "حدث خطأ");
      setReference(result.reference);
      localStorage.setItem("last_complaint_ref", result.reference);
    } catch (e) {
      setError(e instanceof Error ? e.message : "حدث خطأ أثناء الإرسال");
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) {
    return (
      <div className="rounded-md border-2 border-green bg-green-light p-8 text-center">
        <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green" />
        <h2 className="mb-2 text-2xl font-bold text-green-dark">تم إرسال شكايتك بنجاح</h2>
        <p className="mb-4 text-gray-600">رقم المرجع الخاص بك:</p>
        <p className="mb-6 text-3xl font-black text-gold" dir="ltr">{reference}</p>
        <p className="text-sm text-gray-500">
          احتفظ برقم المرجع ورقم هاتفك لمتابعة حالة الشكاية
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-center gap-4">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                step >= s ? "bg-green text-white" : "bg-gray-200 text-gray-500"
              }`}
            >
              {s}
            </div>
            <span className="hidden text-sm sm:inline">
              {s === 1 ? "المعلومات الشخصية" : s === 2 ? "تفاصيل الشكاية" : "التأكيد"}
            </span>
            {s < 3 && <div className="hidden h-px w-8 bg-gray-200 sm:block" />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="full_name">الاسم الكامل *</Label>
              <Input id="full_name" {...register("full_name")} className="mt-1" />
              {errors.full_name && <p className="mt-1 text-xs text-red-600">{errors.full_name.message}</p>}
            </div>
            <div>
              <Label htmlFor="phone">رقم الهاتف *</Label>
              <Input id="phone" dir="ltr" placeholder="0612345678" {...register("phone")} className="mt-1" />
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
            </div>
            <div>
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input id="email" type="email" dir="ltr" {...register("email")} className="mt-1" />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
            </div>
            <div>
              <Label htmlFor="cin">رقم البطاقة الوطنية</Label>
              <Input id="cin" {...register("cin")} className="mt-1" />
            </div>
            <Button type="button" onClick={nextStep} className="w-full">التالي</Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="category">الفئة *</Label>
              <Select id="category" {...register("category")} className="mt-1">
                {Object.entries(COMPLAINT_CATEGORIES).map(([key, val]) => (
                  <option key={key} value={key}>{val.ar}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="subject">الموضوع *</Label>
              <Input id="subject" {...register("subject")} className="mt-1" maxLength={100} />
              {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject.message}</p>}
            </div>
            <div>
              <Label htmlFor="description">الوصف *</Label>
              <Textarea id="description" rows={5} {...register("description")} className="mt-1" />
              {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>}
            </div>
            <div>
              <Label htmlFor="location">الموقع</Label>
              <Input id="location" {...register("location")} className="mt-1" />
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">السابق</Button>
              <Button type="button" onClick={nextStep} className="flex-1">التالي</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="rounded-md bg-gray-50 p-6 space-y-3 text-sm">
              <h3 className="font-bold text-green-dark">ملخص الشكاية</h3>
              <p><strong>الاسم:</strong> {values.full_name}</p>
              <p><strong>الهاتف:</strong> {values.phone}</p>
              {values.email && <p><strong>البريد:</strong> {values.email}</p>}
              <p><strong>الفئة:</strong> {COMPLAINT_CATEGORIES[values.category as keyof typeof COMPLAINT_CATEGORIES]?.ar}</p>
              <p><strong>الموضوع:</strong> {values.subject}</p>
              <p><strong>الوصف:</strong> {values.description}</p>
              {values.location && <p><strong>الموقع:</strong> {values.location}</p>}
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1">السابق</Button>
              <Button type="submit" disabled={submitting} className="flex-1">
                {submitting ? "جاري الإرسال..." : "إرسال الشكاية"}
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
