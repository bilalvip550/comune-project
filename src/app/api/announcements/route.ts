import { NextResponse } from "next/server";
import pool from "@/lib/db/mysql";

export async function GET() {
  try {
    const now = new Date().toISOString().slice(0, 19).replace("T", " ");
    const [rows] = await pool.query(
      `SELECT * FROM announcements 
       WHERE is_active = 1 
         AND starts_at <= ? 
         AND (ends_at IS NULL OR ends_at >= ?)
       ORDER BY created_at DESC`,
      [now, now]
    );
    return NextResponse.json({ announcements: rows });
  } catch {
    return NextResponse.json({ announcements: [] });
  }
}
