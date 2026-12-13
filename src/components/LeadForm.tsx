"use client";

import { useState } from "react";
type LeadType = "contact" | "proposal" | "audit";

type Field = { name: string; label: string; type?: string; required?: boolean; options?: string[]; textarea?: boolean };

const base: Field[] = [
  { name: "name", label: "Full name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
];

const fieldsByType: Record<LeadType, Field[]> = {
  contact: [
    ...base,
    { name: "company", label: "Company" },
    {
      name: "interest",
      label: "I'm interested in",
      options: ["Corporate training", "An Academy course", "360° Business Audit", "Marketing services", "Speaking", "Other"],
    },
    { name: "message", label: "Message", textarea: true },
  ],
  proposal: [
    ...base,
    { name: "company", label: "Company", required: true },
    { name: "team_size", label: "Team size", options: ["1–10", "11–25", "26–50", "51–100", "100+"] },
    { name: "interest", label: "Programme", options: ["Digital sales training", "AI for business", "Corporate training", "Not sure yet"] },
    { name: "message", label: "Preferred dates, goals or budget range", textarea: true },
  ],
  audit: [
    ...base,
    { name: "company", label: "Company", required: true },
    { name: "team_size", label: "Team size", options: ["1–10", "11–25", "26–50", "51–100", "100+"] },
  ],
};

const inputCls =
  "w-full rounded-lg border border-line bg-white px-3.5 py-3 text-[16px] text-ink placeholder:text-muted/70 focus:border-brand focus:outline-none";

export function LeadForm({ type, submitLabel = "Send", dark = false }: { type: LeadType; submitLabel?: string; dark?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const params = new URLSearchParams(window.location.search);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          type,
          page_url: window.location.href,
          utm_source: params.get("utm_source") ?? undefined,
          utm_campaign: params.get("utm_campaign") ?? undefined,
        }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? "Something went wrong.");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  const label = dark ? "text-white" : "text-charcoal";

  if (state === "done") {
    return (
      <div role="status" className={`rounded-[var(--radius-card)] p-6 ${dark ? "bg-white/10 text-white" : "bg-brand-soft text-charcoal"}`}>
        <p className="font-display text-xl font-bold">Thank you. We have your details.</p>
        <p className="mt-2 text-[15px] opacity-85">Our team will contact you within one working day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-4 sm:grid-cols-2">
      {fieldsByType[type].map((f) => (
        <div key={f.name} className={f.textarea ? "sm:col-span-2" : ""}>
          <label htmlFor={`${type}-${f.name}`} className={`mb-1.5 block text-[14px] font-bold ${label}`}>
            {f.label}
            {f.required && <span className="text-brand"> *</span>}
          </label>
          {f.options ? (
            <select id={`${type}-${f.name}`} name={f.name} required={f.required} className={inputCls} defaultValue="">
              <option value="" disabled>Choose one</option>
              {f.options.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : f.textarea ? (
            <textarea id={`${type}-${f.name}`} name={f.name} rows={4} required={f.required} className={inputCls} />
          ) : (
            <input
              id={`${type}-${f.name}`}
              name={f.name}
              type={f.type ?? "text"}
              required={f.required}
              autoComplete={f.name === "name" ? "name" : f.name === "email" ? "email" : f.name === "phone" ? "tel" : f.name === "company" ? "organization" : undefined}
              placeholder={f.name === "phone" ? "+254 7XX XXX XXX" : undefined}
              className={inputCls}
            />
          )}
        </div>
      ))}
      {/* Honeypot: hidden from people, often filled by bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${type}-website`}>Website</label>
        <input id={`${type}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={state === "sending"}
          className="min-h-12 rounded-full bg-brand px-7 text-[16px] font-bold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : submitLabel}
        </button>
        <p className={`text-[13px] ${dark ? "text-white/70" : "text-muted"}`}>
          We use your details only to respond to this request.
        </p>
        {state === "error" && <p role="alert" className="w-full text-[14px] font-semibold text-brand">{error}</p>}
      </div>
    </form>
  );
}
