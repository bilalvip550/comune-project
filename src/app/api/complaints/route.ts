import { NextResponse } from "next/server";
import pool from "@/lib/db/mysql";
import { getComplaintByReferenceAndPhone } from "@/lib/db/queries";
import { generateComplaintReference } from "@/lib/utils";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      full_name,
      phone,
      email,
      cin,
      category,
      subject,
      description,
      location,
    } = body;

    if (!full_name || !phone || !category || !subject || !description) {
      return NextResponse.json({ error: "بيانات ناقصة" }, { status: 400 });
    }

    const reference = generateComplaintReference();
    const id = crypto.randomUUID();

    await pool.query(
      `INSERT INTO complaints (id, reference, full_name, phone, email, cin, category, subject, description, location, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
      [
        id,
        reference,
        full_name,
        phone,
        email || null,
        cin || null,
        category,
        subject,
        description,
        location || null,
      ]
    );

    return NextResponse.json({ reference });
  } catch (err) {
    const message = err instanceof Error ? err.message : "حدث خطأ";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const reference = searchParams.get("reference");
    const phone = searchParams.get("phone");

    if (!reference || !phone) {
      return NextResponse.json({ error: "بيانات ناقصة" }, { status: 400 });
    }

    const complaint = await getComplaintByReferenceAndPhone(reference, phone);
    
    if (!complaint) {
      return NextResponse.json({ complaint: null });
    }

    return NextResponse.json({ complaint });
  } catch {
    return NextResponse.json({ complaint: null });
  }
}
