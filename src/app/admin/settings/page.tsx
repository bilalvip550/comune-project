"use client";

import { useState, useEffect } from "react";
import { DEFAULT_CITY_STATS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const SETTING_KEYS = [
  { key: "population", label: "عدد السكان" },
  { key: "council_members", label: "أعضاء المجلس" },
  { key: "founded", label: "سنة التأسيس" },
  { key: "altitude", label: "الارتفاع (م)" },
  { key: "province", label: "الإقليم" },
  { key: "communes", label: "جماعات الإقليم" },
  { key: "projects", label: "المشاريع التنموية" },
];

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>(DEFAULT_CITY_STATS);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/admin/settings");
      const data = await res.json();
      if (data.settings) {
        const map = data.settings.reduce(
          (acc: Record<string, string>, s: { key: string; value: string }) => ({ ...acc, [s.key]: s.value }),
          {} as Record<string, string>
        );
        setSettings((prev) => ({ ...prev, ...map }));
      }
    }
    load();
  }, []);

  async function handleSave() {
    setSaving(true);
    setSaved(false);
    await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ settings }),
    });
    setSaving(false);
    setSaved(true);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-black text-green-dark">إعدادات الموقع</h1>
      <div className="card-sharp space-y-4 p-6">
        {SETTING_KEYS.map(({ key, label }) => (
          <div key={key}>
            <Label htmlFor={key}>{label}</Label>
            <Input
              id={key}
              value={settings[key] ?? ""}
              onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
              className="mt-1"
            />
          </div>
        ))}
        <Button onClick={handleSave} disabled={saving}>
          {saving ? "جاري الحفظ..." : "حفظ الإعدادات"}
        </Button>
        {saved && <p className="text-sm text-green">تم الحفظ بنجاح</p>}
      </div>
    </div>
  );
}
