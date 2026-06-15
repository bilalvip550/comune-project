"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import type { Complaint } from "@/lib/db/types";
import { COMPLAINT_CATEGORIES, COMPLAINT_STATUSES } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";

export function TrackComplaint() {
  const [reference, setReference] = useState("");
  const [phone, setPhone] = useState("");
  const [complaint, setComplaint] = useState<Complaint | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setNotFound(false);
    setComplaint(null);

    try {
      const res = await fetch(
        `/api/complaints?reference=${encodeURIComponent(reference)}&phone=${encodeURIComponent(phone)}`
      );
      const data = await res.json();
      if (data.complaint) {
        setComplaint(data.complaint);
      } else {
        setNotFound(true);
      }
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="reference">رقم المرجع</Label>
          <Input
            id="reference"
            dir="ltr"
            placeholder="FBS-2026-12345"
            value={reference}
            onChange={(e) => setReference(e.target.value.toUpperCase())}
            className="mt-1"
            required
          />
        </div>
        <div>
          <Label htmlFor="phone">رقم الهاتف</Label>
          <Input
            id="phone"
            dir="ltr"
            placeholder="0612345678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1"
            required
          />
        </div>
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "جاري البحث..." : "متابعة الشكاية"}
        </Button>
      </form>

      {notFound && (
        <div className="rounded-md bg-red-50 p-4 text-center text-sm text-red-700">
          لم يتم العثور على شكاية بهذه البيانات. تحقق من رقم المرجع ورقم الهاتف.
        </div>
      )}

      {complaint && (
        <div className="card-sharp p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-green-dark" dir="ltr">{complaint.reference}</h3>
            <Badge className={COMPLAINT_STATUSES[complaint.status].color}>
              {COMPLAINT_STATUSES[complaint.status].icon}{" "}
              {COMPLAINT_STATUSES[complaint.status].ar}
            </Badge>
          </div>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">الموضوع</dt>
              <dd className="font-semibold">{complaint.subject}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">الفئة</dt>
              <dd>{COMPLAINT_CATEGORIES[complaint.category]?.ar}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">تاريخ الإرسال</dt>
              <dd>{formatDateTime(complaint.created_at)}</dd>
            </div>
            <div>
              <dt className="mb-1 text-gray-500">الوصف</dt>
              <dd className="rounded-md bg-gray-50 p-3">{complaint.description}</dd>
            </div>
            {(complaint.status === "resolved" || complaint.status === "rejected") &&
              complaint.response && (
                <div>
                  <dt className="mb-1 text-gray-500">الرد</dt>
                  <dd className="rounded-md bg-green-light p-3 text-green-dark">
                    {complaint.response}
                  </dd>
                </div>
              )}
          </dl>
        </div>
      )}
    </div>
  );
}
