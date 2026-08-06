import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  pickup?: string;
  dropoff?: string;
  message?: string;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, phone, service, message } = payload;

  if (!name || !email || !phone || !service || !message) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  // NOTE: Wire this up to your email/CRM provider of choice, e.g.:
  //   - Resend (https://resend.com)
  //   - SendGrid
  //   - A webhook into your CRM (HubSpot, Pipedrive, etc.)
  // Example with Resend:
  //
  // await fetch("https://api.resend.com/emails", {
  //   method: "POST",
  //   headers: {
  //     Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
  //     "Content-Type": "application/json",
  //   },
  //   body: JSON.stringify({
  //     from: "quotes@completemoveservices.co.uk",
  //     to: "haseebbuttart@gmail.com",
  //     subject: `New quote request from ${name}`,
  //     text: JSON.stringify(payload, null, 2),
  //   }),
  // });

  console.log("New contact/quote request:", payload);

  return NextResponse.json({ ok: true });
}
