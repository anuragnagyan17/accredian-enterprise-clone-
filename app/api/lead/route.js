import { NextResponse } from "next/server";

// Simple in-memory store. Resets on every deploy/restart — good enough for
// a demo/mock API. Swap for a database call to persist real submissions.
const leads = [];

export async function POST(req) {
  const body = await req.json().catch(() => null);

  if (!body || typeof body.name !== "string" || typeof body.email !== "string") {
    return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
  }

  const lead = {
    name: body.name,
    email: body.email,
    company: typeof body.company === "string" ? body.company : "",
    message: typeof body.message === "string" ? body.message : "",
    receivedAt: new Date().toISOString(),
  };

  leads.push(lead);

  return NextResponse.json({ ok: true, lead }, { status: 201 });
}

export async function GET() {
  return NextResponse.json({ count: leads.length, leads });
}
