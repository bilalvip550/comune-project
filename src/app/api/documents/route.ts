import { NextResponse } from "next/server";
import pool from "@/lib/db/mysql";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");
    const year = searchParams.get("year");

    let sql = "SELECT * FROM documents WHERE is_public = 1";
    const params: (string | number)[] = [];

    if (type) {
      sql += " AND type = ?";
      params.push(type);
    }
    if (year) {
      sql += " AND year = ?";
      params.push(parseInt(year));
    }
    sql += " ORDER BY year DESC";

    const [rows] = await pool.query(sql, params);
    return NextResponse.json({ documents: rows });
  } catch {
    return NextResponse.json({ documents: [] });
  }
}
