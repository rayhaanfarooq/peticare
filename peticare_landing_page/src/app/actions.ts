"use server";

export type JoinState = {
  status: "idle" | "joined" | "error";
  message?: string;
  email?: string;
  software?: string;
};

/**
 * Sends a signup to WAITLIST_WEBHOOK_URL as JSON (Zapier, Make, Slack, your API).
 * Without that variable, signups print to the terminal in development and are
 * refused in production, so no clinic is told it joined a list that isn't there.
 */
export async function joinList(
  _previous: JoinState,
  form: FormData,
): Promise<JoinState> {
  const email = String(form.get("email") ?? "").trim().slice(0, 254);
  const software = String(form.get("software") ?? "").trim().slice(0, 120);

  // Hidden from people, so only bots fill it in.
  if (form.get("website")) return { status: "joined", email };

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return {
      status: "error",
      message: "That email doesn’t look complete. Check it and try again.",
      email,
      software,
    };
  }

  const failed: JoinState = {
    status: "error",
    message: "We couldn’t save your email just now. Please try again in a minute.",
    email,
    software,
  };

  const url = process.env.WAITLIST_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV === "production") {
      console.error("WAITLIST_WEBHOOK_URL is not set, so a signup was refused.");
      return failed;
    }
    console.log("[early list]", { email, software });
    return { status: "joined", email };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, software }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Webhook answered ${response.status}`);
    return { status: "joined", email };
  } catch (error) {
    console.error("Early list signup failed:", error);
    return failed;
  }
}
