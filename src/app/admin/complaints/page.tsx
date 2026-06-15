"use client";

import { useState, useEffect } from "react";
import type { Complaint, ComplaintStatus } from "@/lib/db/types";
import { COMPLAINT_CATEGORIES, COMPLAINT_STATUSES } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";
import { DataTable } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function AdminComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadComplaints() {
    const res = await fetch("/api/admin/complaints");
    const data = await res.json();
    setComplaints(data.complaints ?? []);
    setLoading(false);
  }

  useEffect(() => {
    loadComplaints();
  }, []);

  async function updateComplaint(
    id: string,
    updates: { status?: ComplaintStatus; response?: string | null }
  ) {
    await fetch("/api/admin/complaints", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...updates }),
    });
    await loadComplaints();
  }

  if (loading) {
    return <p className="text-gray-400">جاري التحميل...</p>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-black text-green-dark">إدارة الشكايات</h1>
      <DataTable
        data={complaints}
        columns={[
          { key: "reference", label: "المرجع", render: (r) => <span dir="ltr" className="font-mono text-xs">{r.reference}</span> },
          { key: "full_name", label: "المواطن" },
          { key: "category", label: "الفئة", render: (r) => COMPLAINT_CATEGORIES[r.category]?.ar },
          {
            key: "status",
            label: "الحالة",
            render: (r) => (
              <Badge className={COMPLAINT_STATUSES[r.status].color}>
                {COMPLAINT_STATUSES[r.status].ar}
              </Badge>
            ),
          },
          { key: "created_at", label: "التاريخ", render: (r) => formatDateTime(r.created_at) },
        ]}
        renderExpanded={(complaint) => (
          <ComplaintDetail
            complaint={complaint}
            onUpdate={(updates) => updateComplaint(complaint.id, updates)}
          />
        )}
      />
    </div>
  );
}

function ComplaintDetail({
  complaint,
  onUpdate,
}: {
  complaint: Complaint;
  onUpdate: (updates: { status?: ComplaintStatus; response?: string | null }) => void;
}) {
  const [status, setStatus] = useState<ComplaintStatus>(complaint.status);
  const [response, setResponse] = useState(complaint.response ?? "");

  return (
    <div className="space-y-4 text-sm">
      <div className="grid gap-2 sm:grid-cols-2">
        <p><strong>الهاتف:</strong> {complaint.phone}</p>
        <p><strong>البريد:</strong> {complaint.email ?? "—"}</p>
        <p><strong>الموضوع:</strong> {complaint.subject}</p>
        <p><strong>الموقع:</strong> {complaint.location ?? "—"}</p>
      </div>
      <p><strong>الوصف:</strong> {complaint.description}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold">تحديث الحالة</label>
          <Select value={status} onChange={(e) => setStatus(e.target.value as ComplaintStatus)}>
            {Object.entries(COMPLAINT_STATUSES).map(([key, val]) => (
              <option key={key} value={key}>{val.ar}</option>
            ))}
          </Select>
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs font-bold">الرد</label>
        <Textarea value={response} onChange={(e) => setResponse(e.target.value)} rows={3} />
      </div>
      <Button
        size="sm"
        onClick={() => onUpdate({ status, response: response || null })}
      >
        حفظ التغييرات
      </Button>
    </div>
  );
}
