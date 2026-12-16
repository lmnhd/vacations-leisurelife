import { randomUUID } from "crypto";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { chatDynamoDocumentClient } from "@/lib/chat/dynamo-client";

// Leads live in AWS DynamoDB alongside the rest of the deals system.
// No third-party / free-tier database may sit in the path of a lead capture.
const LEADS_TABLE_NAME = process.env.DEALS_SYSTEM_TABLE_NAME ?? "lll-deals-system";

export type LeadKind = "contact" | "preregister";

/**
 * Persist a lead submission. Partition per kind, sorted by time, so all leads of
 * a kind can be listed with a single Query (no table scans).
 */
export async function saveLead(
  kind: LeadKind,
  payload: Record<string, unknown>
): Promise<{ leadId: string; createdAt: string }> {
  const leadId = randomUUID();
  const createdAt = new Date().toISOString();

  await chatDynamoDocumentClient.send(
    new PutCommand({
      TableName: LEADS_TABLE_NAME,
      Item: {
        PK: `LEAD#${kind}`,
        SK: `${createdAt}#${leadId}`,
        entityType: "lead",
        leadKind: kind,
        leadId,
        createdAt,
        payload,
      },
    })
  );

  return { leadId, createdAt };
}
