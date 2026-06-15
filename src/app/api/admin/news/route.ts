import { NextResponse } from "next/server";
import pool from "@/lib/db/mysql";
import type { RowDataPacket } from "mysql2";
import crypto from "crypto";
import { slugify } from "@/lib/utils";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (id) {
      const [rows] = await pool.query<RowDataPacket[]>("SELECT * FROM news WHERE id = ?", [id]);
      return NextResponse.json({ news: rows[0] ?? null });
    }
    const [rows] = await pool.query("SELECT * FROM news ORDER BY created_at DESC");
    return NextResponse.json({ news: rows });
  } catch {
    return NextResponse.json({ news: null });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const id = crypto.randomUUID();
    const slug = slugify(body.title_ar) || `article-${Date.now()}`;
    await pool.query(
      `INSERT INTO news (id, title_ar, title_fr, body_ar, slug, category, cover_image, tags, is_published, is_featured, published_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id, body.title_ar, body.title_fr ?? null, body.body_ar, slug,
        body.category, body.cover_image ?? null,
        body.tags ? JSON.stringify(body.tags) : null,
        body.is_published ? 1 : 0, body.is_featured ? 1 : 0,
        body.published_at || new Date().toISOString(),
      ]
    );
    return NextResponse.json({ success: true, id });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "خطأ";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, ...fields } = body;
    const slug = slugify(fields.title_ar) || `article-${Date.now()}`;
    await pool.query(
      `UPDATE news SET title_ar=?, title_fr=?, body_ar=?, slug=?, category=?, cover_image=?, tags=?, is_published=?, is_featured=?, published_at=? WHERE id=?`,
      [
        fields.title_ar, fields.title_fr ?? null, fields.body_ar, slug,
        fields.category, fields.cover_image ?? null,
        fields.tags ? JSON.stringify(fields.tags) : null,
        fields.is_published ? 1 : 0, fields.is_featured ? 1 : 0,
        fields.published_at || new Date().toISOString(), id,
      ]
    );
    return NextResponse.json({ success: true });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "خطأ";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
