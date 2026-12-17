"use server";

import { site } from "@/lib/site";

export type ApplyState = { status: "idle" | "sent" | "error"; message?: string };

// Labels for the email, in the order they appear on the form.
const fields: { name: string; label: string; required?: boolean; max?: number }[] = [
  { name: "name", label: "Name", required: true, max: 120 },
  { name: "email", label: "Email", required: true, max: 200 },
  { name: "phone", label: "Phone", required: true, max: 40 },
  { name: "town", label: "Town", required: true, max: 80 },
  { name: "experience", label: "Years shooting real estate", required: true, max: 40 },
  { name: "business", label: "Business name", max: 120 },
  { name: "services", label: "Services they deliver", max: 400 },
  { name: "portfolio", label: "Portfolio links", required: true, max: 1000 },
  { name: "availability", label: "Days usually free", required: true, max: 40 },
  { name: "camera", label: "Camera body", required: true, max: 120 },
  { name: "lenses", label: "Lenses", required: true, max: 300 },
  { name: "tripod", label: "Tripod", required: true, max: 120 },
  { name: "drone", label: "Drone", max: 120 },
  { name: "part107", label: "FAA Part 107", required: true, max: 5 },
  { name: "insurance", label: "Liability insurance", required: true, max: 5 },
  { name: "about", label: "About them", required: true, max: 4000 },
  { name: "why", label: "Why Wine Country Exposure", max: 4000 },
];

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function applyAsPhotographer(formData: FormData): Promise<ApplyState> {
  // Hidden "website" field: people never see it, spam bots fill it in. Pretend it worked.
  if (String(formData.get("website") ?? "").trim()) return { status: "sent" };

  const values: Record<string, string> = {};
  for (const f of fields) {
    const raw = f.name === "services" ? formData.getAll(f.name).map(String).join(", ") : String(formData.get(f.name) ?? "");
    const value = raw.trim();
    if (f.required && !value) return { status: "error", message: `Please fill in "${f.label}".` };
    if (f.max && value.length > f.max) return { status: "error", message: `"${f.label}" is too long.` };
    values[f.name] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    return { status: "error", message: "Please check your email address." };
  }

  const text = [
    "New photographer application from winecountryexposure.com/photographers",
    "",
    ...fields.map((f) => `${f.label}: ${values[f.name] || "(blank)"}`),
    "",
    "Reply to this email to answer the applicant directly.",
  ].join("\n");

  const failed: ApplyState = { status: "error", message: `Sorry, something went wrong. Please email us at ${site.email}.` };

  // Google Apps Script web app (scripts/photographer-applications.gs): logs to a Sheet and emails us.
  // Keep its URL server-side only (Vercel env var), so nobody can post to it directly.
  const webhookUrl = process.env.PHOTOGRAPHER_APPLY_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    if (process.env.NODE_ENV !== "production") {
      // Local testing without the script set up: print the email instead of sending it.
      console.log("[photographer application, not sent: PHOTOGRAPHER_APPLY_WEBHOOK_URL missing]\n" + text);
      return { status: "sent" };
    }
    console.error("Photographer application could not be sent: PHOTOGRAPHER_APPLY_WEBHOOK_URL is not set.");
    return failed;
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        subject: oneLine(`Photographer application: ${values.name} (${values.town})`),
        replyTo: values.email,
        text,
        fields: fields.map((f) => ({ label: f.label, value: values[f.name] })),
      }),
    });
    const result = res.ok ? ((await res.json().catch(() => null)) as { ok?: boolean } | null) : null;
    if (!result?.ok) {
      console.error("Photographer application script failed", res.status);
      return failed;
    }
  } catch (err) {
    console.error("Photographer application request failed", err);
    return failed;
  }

  return { status: "sent" };
}
