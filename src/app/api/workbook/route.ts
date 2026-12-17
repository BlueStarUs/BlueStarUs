import { createHmac, timingSafeEqual } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { POST as createLead } from "@/app/api/admin/leads/route";

/**
 * Free workbook gate. The PDF is not in /public, so there is no direct link to it.
 * POST records the lead (same path as every site form, including HubSpot) and returns a
 * download link that is signed and expires after 30 minutes. GET serves the file for a valid link.
 */
const FILE = path.join(process.cwd(), "private", "Blue-Stars-College-Planning-Foundations-Workbook.pdf");
const DOWNLOAD_NAME = "Blue-Stars-College-Planning-Foundations-Workbook.pdf";
const TTL_MS = 30 * 60 * 1000;

function secret() {
  return process.env.WORKBOOK_SECRET || process.env.ADMIN_JWT_SECRET || "";
}

function sign(expires: number) {
  return createHmac("sha256", secret()).update(`workbook:${expires}`).digest("base64url");
}

function isValid(token: string | null) {
  if (!token || !secret()) return false;
  const [exp, sig] = token.split(".");
  const expires = Number(exp);
  if (!expires || Date.now() > expires || !sig) return false;
  const expected = Buffer.from(sign(expires));
  const given = Buffer.from(sig);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const grade = String(body.grade || "").trim();
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !grade) {
    return NextResponse.json(
      { success: false, message: "Please enter your name, a valid email and your student's grade." },
      { status: 400 }
    );
  }
  if (!secret()) {
    return NextResponse.json({ success: false, message: "Download is not configured." }, { status: 500 });
  }

  // Record the lead exactly like the other site forms do.
  const leadReq = new NextRequest(new URL("/api/admin/leads", req.url), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      email,
      studentGrade: grade,
      serviceInterest: "Free Workbook",
      message: `Requested Free Workbook: Blue Stars College Planning Foundations. Grade: ${grade}`,
      source: "Free Workbook Form",
    }),
  });
  try {
    await createLead(leadReq);
  } catch {
    // A lead-store hiccup should not stop the family from getting the workbook.
  }

  const expires = Date.now() + TTL_MS;
  return NextResponse.json({ success: true, url: `/api/workbook?t=${expires}.${sign(expires)}` });
}

export async function GET(req: NextRequest) {
  if (!isValid(req.nextUrl.searchParams.get("t"))) {
    return NextResponse.redirect(new URL("/free-workbook", req.url), 303);
  }
  const file = await fs.readFile(FILE);
  return new NextResponse(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${DOWNLOAD_NAME}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
