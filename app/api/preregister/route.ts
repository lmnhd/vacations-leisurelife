import { NextResponse } from "next/server";

import { saveLead } from "@/lib/leads/lead-store";
import { sendAdminPushNotification } from "@/lib/pushover";

export async function POST(req: Request) {
  try {
    const body: unknown = await req.json();
    const payload = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;

    const saved = await saveLead("preregister", { tripName: "School Daze Cruise", ...payload });

    try {
      const partyName = typeof payload.partyName === "string" ? payload.partyName : "unknown party";
      await sendAdminPushNotification(`New School Daze pre-registration: ${partyName}`);
    } catch (pushError) {
      console.error("[PREREGISTER_PUSHOVER_ERROR]", pushError);
    }

    return NextResponse.json({ id: saved.leadId, createdAt: saved.createdAt });
  } catch (error) {
    console.error("[PREREGISTER_LEAD_STORE_ERROR]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
