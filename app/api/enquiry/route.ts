import { NextResponse } from "next/server";
import { validateEnquiry, type EnquiryInput } from "@/data/lib/validation";

function isEnquiryInput(value: unknown): value is EnquiryInput {
  if (typeof value !== "object" || value === null) return false;

  return ["name", "email", "phone", "interest", "message"].every(
    (field) => typeof (value as Record<string, unknown>)[field] === "string",
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Request body must be valid JSON." }, { status: 400 });
  }

  if (!isEnquiryInput(payload) || Object.values(payload).some((value) => value.length > 5000)) {
    return NextResponse.json({ message: "Please provide valid enquiry details." }, { status: 400 });
  }

  if (Object.keys(validateEnquiry(payload)).length > 0) {
    return NextResponse.json({ message: "Please provide valid enquiry details." }, { status: 400 });
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      { message: "Enquiry submissions are not available right now. Please contact us by phone or email." },
      { status: 503 },
    );
  }

  let webhook: URL;
  try {
    webhook = new URL(webhookUrl);
  } catch {
    console.error("ENQUIRY_WEBHOOK_URL must be a valid URL.");
    return NextResponse.json({ message: "Enquiry submissions are not available right now." }, { status: 500 });
  }

  if (webhook.protocol !== "https:" && webhook.protocol !== "http:") {
    console.error("ENQUIRY_WEBHOOK_URL must use HTTP or HTTPS.");
    return NextResponse.json({ message: "Enquiry submissions are not available right now." }, { status: 500 });
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "error",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      console.error("Enquiry webhook returned an unsuccessful response.", response.status);
      return NextResponse.json(
        { message: "We could not send your enquiry. Please try again." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error(
      "Enquiry webhook request failed.",
      error instanceof Error ? error.name : "Unknown error",
    );
    return NextResponse.json(
      { message: "We could not send your enquiry. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ message: "Thank you. We will be in touch shortly." });
}
