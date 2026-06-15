import { NextResponse } from "next/server";
import pool from "@/lib/db/mysql";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT `key`, value FROM site_settings");
    return NextResponse.json({ settings: rows });
  } catch {
    return NextResponse.json({ settings: [] });
  }
}

export async function POST(request: Request) {
  try {
    const { settings } = await request.json();
    for (const [key, value] of Object.entries(settings)) {
      await pool.query(
        "INSERT INTO site_settings (`key`, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = ?",
        [key, value, value]
      );
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "فشل الحفظ" }, { status: 500 });
  }
}
