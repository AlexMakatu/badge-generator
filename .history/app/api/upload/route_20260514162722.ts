import { NextRequest, NextResponse } from "next/server";
import * as XLSX from "xlsx";
import { z } from "zod";

const GuestSchema = z.object({
  guestId: z.string().max(50),
  name: z.string().max(100),
  company: z.string().max(100),
});

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // FILE SIZE LIMIT
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "File too large" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();

    const buffer = Buffer.from(bytes);

    const workbook = XLSX.read(buffer, {
      type: "buffer",
    });

    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    const rows = XLSX.utils.sheet_to_json<any>(sheet);

    const guests = rows.map((row) => {
      return GuestSchema.parse({
        guestId: String(
          row.guestId ?? row.GuestId ?? row["Guest ID"] ?? "",
        ).replace(/^[=+\-@]/, ""),

        name: String(row.name ?? row.Name ?? ""),

        company: String(row.company ?? row.Company ?? ""),
      });
    });

    return NextResponse.json({
      guests,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json({ error: "Invalid spreadsheet" }, { status: 400 });
  }
}
