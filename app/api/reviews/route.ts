import { NextResponse } from "next/server";

const API_URL = process.env.API_URL ?? "http://localhost:8000/api";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  if (body.website) return NextResponse.json({ message: "Thank you." }); // spam bot

  try {
    const res = await fetch(`${API_URL}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name: body.name, role: body.role, service: body.service, message: body.message, rating: body.rating }),
    });
    return NextResponse.json(await res.json(), { status: res.status });
  } catch {
    return NextResponse.json({ message: "Couldn't reach the server. Please try again." }, { status: 502 });
  }
}
