/**
 * MailerLite API v2 integration for the RFP Radar lead capture.
 */

interface SubscriberPayload {
  email: string;
  name: string;
  company?: string;
}

interface MailerLiteResponse {
  success: boolean;
  error?: string;
}

export async function upsertSubscriber(
  payload: SubscriberPayload
): Promise<MailerLiteResponse> {
  const apiKey = process.env.MAILERLITE_API_KEY;
  const groupId = process.env.MAILERLITE_GROUP_ID;

  if (!apiKey || !groupId) {
    console.warn(
      "[mailerlite] MAILERLITE_API_KEY or MAILERLITE_GROUP_ID not set, skipping subscriber upsert"
    );
    return { success: true };
  }

  try {
    const subRes = await fetch("https://connect.mailerlite.com/api/subscribers", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
      body: JSON.stringify({
        email: payload.email,
        fields: {
          name: payload.name,
          ...(payload.company ? { company: payload.company } : {}),
          last_rfp_radar_capture: new Date().toISOString(),
        },
      }),
    });

    if (!subRes.ok) {
      const text = await subRes.text();
      throw new Error(`MailerLite subscriber upsert failed: ${subRes.status} ${text}`);
    }

    const subData = await subRes.json();
    const subscriberId: string = subData?.data?.id;

    if (!subscriberId) {
      throw new Error("MailerLite did not return a subscriber ID");
    }

    const groupRes = await fetch(
      `https://connect.mailerlite.com/api/groups/${groupId}/subscribers/${subscriberId}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: "application/json",
        },
      }
    );

    if (!groupRes.ok) {
      const text = await groupRes.text();
      throw new Error(`MailerLite group add failed: ${groupRes.status} ${text}`);
    }

    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[mailerlite] Error:", message);
    return { success: false, error: message };
  }
}
