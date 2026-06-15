import { NextResponse } from "next/server";
import pool from "@/lib/db/mysql";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM complaints ORDER BY created_at DESC");
    return NextResponse.json({ complaints: rows });
  } catch {
    return NextResponse.json({ complaints: [] });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, status, response } = await request.json();
    if (!id) return NextResponse.json({ error: "معرف مطلوب" }, { status: 400 });

    await pool.query(
      "UPDATE complaints SET status = ?, response = ? WHERE id = ?",
      [status, response ?? null, id]
    );
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "فشل التحديث" }, { status: 500 });
  }
}
