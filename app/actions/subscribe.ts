"use server";

import { CONSENT_TEXT } from "@/content/facts";
import { getSupabase } from "@/lib/supabase";

export type SubscribeState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  // Honeypot: real people never fill this hidden field.
  if (String(formData.get("company") ?? "").trim() !== "") {
    return { status: "success", message: "Thanks! Check your inbox for the checklist." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const consent = formData.get("consent") === "yes";

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (!consent) {
    return { status: "error", message: "Please tick the box to agree to receive the checklist by email." };
  }

  const supabase = getSupabase();
  if (!supabase) {
    return { status: "error", message: "Sign-up is not available right now. Please try again later." };
  }

  // consent_text is set on the server, never taken from the browser. created_at defaults to now() in the database.
  const { error } = await supabase.from("leads").insert({
    email,
    consent: true,
    consent_text: CONSENT_TEXT,
    source: "pin-check-landing",
  });

  if (error) {
    if (error.code === "23505") {
      return { status: "success", message: "You're already on the list. The checklist will arrive by email." };
    }
    console.error("leads insert failed:", error.code);
    return { status: "error", message: "Something went wrong. Please try again in a moment." };
  }

  return {
    status: "success",
    message: "Thanks! The free Pinterest pin checklist will arrive by email. You can unsubscribe any time.",
  };
}
