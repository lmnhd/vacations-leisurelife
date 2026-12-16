import { NextResponse } from "next/server";

import { saveLead } from "@/lib/leads/lead-store";
import { sendAdminPushNotification } from "@/lib/pushover";

function readString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export async function POST(req: Request) {
  const body: unknown = await req.json();
  const fields = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;

  const firstName = readString(fields.firstName);
  const lastName = readString(fields.lastName);
  const email = readString(fields.email);
  const phone = readString(fields.phone);
  const contactMethod = readString(fields.contactMethod);
  const comments = readString(fields.comments);
  const contactValue = contactMethod === "email" ? email : phone;

  try {
    await saveLead("contact", { firstName, lastName, email, phone, contactMethod, comments });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[CONTACT_LEAD_STORE_ERROR]", error);
    // Never lose the lead: the push carries the full contact details even if storage fails.
    try {
      await sendAdminPushNotification(
        `LEAD STORE FAILED (${message}) - contact request: ${firstName} ${lastName}\nMethod: ${contactMethod}\nContact: ${contactValue || "not provided"}\nComments: ${comments || "none"}`
      );
    } catch (pushError) {
      console.error("[CONTACT_PUSHOVER_ERROR]", pushError);
    }
    return new NextResponse("Internal Server Error", { status: 500 });
  }

  try {
    await sendAdminPushNotification(
      `New Leisure Life Contact Request: ${firstName} ${lastName}\nMethod: ${contactMethod}\nContact: ${contactValue || "not provided"}\nComments: ${comments || "none"}`
    );
  } catch (pushError) {
    console.error("[CONTACT_PUSHOVER_ERROR]", pushError);
  }

  return new NextResponse("complete", { status: 200 });
}
