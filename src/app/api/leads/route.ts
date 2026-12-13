import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { leadSchema, type Lead } from "@/lib/leads";
import { site } from "@/content/site";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check the form." }, { status: 422 });
  }
  const { website, ...lead } = parsed.data;
  // Honeypot filled: pretend success, store nothing.
  if (website) return NextResponse.json({ ok: true });

  const saved = await saveLead(lead);
  await notify(lead).catch((e) => console.error("lead notify failed", e));

  if (!saved) {
    // No database configured yet: still log so nothing is silently lost in development.
    console.warn("[leads] Supabase not configured; lead not stored:", lead.type, lead.email);
  }
  return NextResponse.json({ ok: true });
}

async function saveLead(lead: Omit<Lead, "website">) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("leads").insert({ ...lead, status: "new" });
  if (error) {
    console.error("[leads] insert failed", error);
    throw new Error("Could not save lead");
  }
  return true;
}

/** Emails the sales inbox through Resend when RESEND_API_KEY is set. */
async function notify(lead: Omit<Lead, "website">) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_NOTIFY_EMAIL ?? site.email;
  const from = process.env.LEADS_FROM_EMAIL;
  if (!key || !from) return;
  const lines = Object.entries(lead)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject: `New ${lead.type} lead: ${lead.name}${lead.company ? ` (${lead.company})` : ""}`, text: lines }),
  });
}
