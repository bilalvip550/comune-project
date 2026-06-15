import { NextResponse } from "next/server";
import pool from "@/lib/db/mysql";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    let sql = "SELECT * FROM projects";
    const params: string[] = [];

    if (status) {
      sql += " WHERE status = ?";
      params.push(status);
    }
    sql += " ORDER BY created_at DESC";

    const [rows] = await pool.query(sql, params);
    return NextResponse.json({ projects: rows });
  } catch {
    return NextResponse.json({ projects: [] });
  }
}
