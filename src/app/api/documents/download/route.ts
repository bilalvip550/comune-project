import { NextResponse } from "next/server";
import { incrementDocumentDownloads } from "@/lib/db/queries";

export async function POST(request: Request) {
  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "معرف مطلوب" }, { status: 400 });
    }

    await incrementDocumentDownloads(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false });
  }
}
