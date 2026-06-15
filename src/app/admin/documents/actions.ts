"use server";

import pool from "@/lib/db/mysql";
import { revalidatePath } from "next/cache";
import crypto from "crypto";
import type { DocumentType } from "@/lib/db/types";

export async function deleteDocument(id: string) {
  try {
    await pool.query("DELETE FROM documents WHERE id = ?", [id]);
    revalidatePath("/admin/documents");
    return { success: true };
  } catch {
    return { error: "Failed to delete document" };
  }
}

export async function createDocument(data: {
  title_ar: string;
  type: DocumentType;
  year: number;
  file_url: string;
  file_size: number;
  is_public: boolean;
}) {
  try {
    const id = crypto.randomUUID();
    await pool.query(
      `INSERT INTO documents (id, title_ar, type, year, file_url, file_size, is_public, downloads) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 0)`,
      [
        id,
        data.title_ar,
        data.type,
        data.year,
        data.file_url,
        data.file_size,
        data.is_public,
      ]
    );
    revalidatePath("/admin/documents");
    return { success: true };
  } catch {
    return { error: "Failed to create document" };
  }
}
