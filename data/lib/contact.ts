import type { EnquiryInput } from "./validation";

export interface EnquiryResult {
  ok: boolean;
  message: string;
}

/**
 * Client-side integration point for enquiries. It posts to our own API route,
 * which forwards to the backend configured via ENQUIRY_WEBHOOK_URL. Until a
 * backend is configured, the route answers 503 and this returns ok: false.
 */
export async function submitEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  try {
    const response = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    const data = (await response.json().catch(() => null)) as { message?: string } | null;

    if (!response.ok) {
      return {
        ok: false,
        message: data?.message ?? "We could not send your enquiry. Please try again.",
      };
    }

    return { ok: true, message: data?.message ?? "Thank you. We will be in touch shortly." };
  } catch {
    return {
      ok: false,
      message: "Network error. Check your connection and try again.",
    };
  }
}
