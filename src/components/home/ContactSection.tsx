"use client";

import { MapPin, Phone, Printer, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactSection() {
  return (
    <section className="py-16" id="contact">
      <div className="container-main">
        <div className="mb-11 text-center">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[3px] text-gold">
            تواصلوا معنا
          </p>
          <h2 className="mb-2 text-3xl font-black text-green-dark">بوابة التواصل</h2>
          <div className="mx-auto h-[3px] w-[60px] bg-gold"></div>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            <h3 className="mb-2 text-lg font-extrabold text-green-dark">
              معلومات الاتصال
            </h3>

            <div className="flex items-start gap-3.5">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-green-light text-green">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <strong className="text-gray-900">العنوان</strong>
                <div className="mt-0.5 text-sm text-gray-500">
                  دار الجماعة، الساحة الإدارية — الفقيه بن صالح، المغرب
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-green-light text-green">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <strong className="text-gray-900">الهاتف</strong>
                <div className="mt-0.5 text-sm text-gray-500" dir="ltr">
                  +212 5 23 XX XX XX
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-green-light text-green">
                <Printer className="h-5 w-5" />
              </div>
              <div>
                <strong className="text-gray-900">الفاكس</strong>
                <div className="mt-0.5 text-sm text-gray-500" dir="ltr">
                  +212 5 23 XX XX XX
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-green-light text-green">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <strong className="text-gray-900">البريد الإلكتروني</strong>
                <div className="mt-0.5 text-sm text-gray-500">
                  contact@fkihbensalah.ma
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-green-light text-green">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <strong className="text-gray-900">أوقات الاستقبال</strong>
                <div className="mt-0.5 text-sm text-gray-500">
                  الإثنين – الجمعة: 8:30 – 16:30<br />
                  الجمعة: 8:30 – 12:00
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-extrabold text-green-dark">
              أرسلوا رسالتكم
            </h3>
            <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="fullName">الاسم الكامل</Label>
                  <Input id="fullName" placeholder="أدخل اسمك الكامل" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="phone">الهاتف</Label>
                  <Input id="phone" type="tel" dir="ltr" placeholder="+212 6XX XXX XXX" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input id="email" type="email" dir="ltr" placeholder="example@mail.com" />
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="subject">موضوع الرسالة</Label>
                <select 
                  id="subject"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">اختر الموضوع</option>
                  <option>الحالة المدنية</option>
                  <option>رخص البناء</option>
                  <option>شكاية</option>
                  <option>اقتراح</option>
                  <option>أخرى</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="message">الرسالة</Label>
                <Textarea id="message" placeholder="اكتب رسالتك هنا..." className="min-h-[120px]" />
              </div>
              <Button type="submit" className="w-fit bg-green font-bold text-white hover:bg-green-dark">
                إرسال الرسالة ←
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
