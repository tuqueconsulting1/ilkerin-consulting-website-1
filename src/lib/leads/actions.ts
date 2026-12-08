"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { after } from "next/server";
import { z } from "zod";
import { createPublicClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getSiteSettings } from "@/lib/site-settings";
import { sendTeamNotification, sendVisitorConfirmation, type LeadForEmail } from "./emails";
import { consultationSchema, contactSchema, type FieldErrors, type FormState } from "./schema";

const MIN_FILL_MS = 3000; // humans take longer than 3s to fill a form

const TRACKING_FIELDS = [
  "source_page",
  "referrer",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

/**
 * FormData -> plain object. Empty text fields stay as "" so the schema gives its own
 * friendly message (missing keys, e.g. an unticked checkbox, stay undefined).
 */
function formValues(formData: FormData, keys: string[]) {
  const out: Record<string, string> = {};
  for (const k of keys) {
    const v = formData.get(k);
    if (typeof v === "string") out[k] = v;
  }
  return out;
}

/** Like formValues but drops empty strings (for optional tracking fields). */
function nonEmptyValues(formData: FormData, keys: readonly string[]) {
  return Object.fromEntries(Object.entries(formValues(formData, [...keys])).filter(([, v]) => v.trim() !== ""));
}

function looksLikeBot(formData: FormData) {
  if (String(formData.get("website") ?? "").trim() !== "") return true; // honeypot
  const started = Number(formData.get("form_started_at"));
  return Number.isFinite(started) && started > 0 && Date.now() - started < MIN_FILL_MS;
}

async function verifyTurnstile(formData: FormData, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured yet: rely on honeypot + timing + rate limit
  const token = String(formData.get("cf-turnstile-response") ?? "");
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  return data.success === true;
}

function clientIp(h: Headers) {
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
}

function hashIp(ip: string | null) {
  if (!ip) return null;
  const salt = process.env.LEADS_IP_SALT ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? "ilkerin";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

function fieldErrorsFrom(error: z.ZodError): FieldErrors {
  const flat = z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
  return Object.fromEntries(Object.entries(flat).map(([k, v]) => [k, v?.[0]]));
}

/** Error messages end with the main phone number from the site settings. */
const genericError = (phone: string) =>
  `Sorry, we couldn't send your message. Please try again, or call us on ${phone}.`;

async function submit(
  type: "contact" | "consultation",
  schema: typeof contactSchema | typeof consultationSchema,
  keys: string[],
  formData: FormData,
): Promise<FormState> {
  const values = formValues(formData, [...keys, "consent"]);
  const successMessage =
    type === "consultation"
      ? "Thank you. We've received your request and will contact you within one working day to confirm a time."
      : "Thank you. We've received your message and will reply within one working day.";

  // Pretend success to bots so they don't retry.
  if (looksLikeBot(formData)) return { status: "success", message: successMessage };

  const h = await headers();
  const ip = clientIp(h);
  const phone = (await getSiteSettings()).settings.primaryPhone;

  if (!(await verifyTurnstile(formData, ip))) {
    return { status: "error", message: "Please complete the security check and try again.", values };
  }

  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrorsFrom(parsed.error),
      values,
    };
  }

  if (!isSupabaseConfigured) {
    console.error("[leads] Supabase not configured; lead not saved");
    return { status: "error", message: genericError(phone), values };
  }

  const tracking = nonEmptyValues(formData, TRACKING_FIELDS);
  const payload = {
    type,
    ...parsed.data,
    consent: true,
    ...tracking,
    ip_hash: hashIp(ip),
    user_agent: h.get("user-agent")?.slice(0, 400),
  };

  const { data: id, error } = await createPublicClient().rpc("submit_lead", { payload });

  if (error) {
    if (error.message.includes("rate_limited")) {
      return {
        status: "error",
        message: `You've sent several messages in a short time. Please wait a few minutes, or call us on ${phone}.`,
        values,
      };
    }
    if (error.message.includes("date_in_past")) {
      return {
        status: "error",
        message: "Please check the highlighted fields.",
        fieldErrors: { preferred_date: "Choose a date from tomorrow onwards." },
        values,
      };
    }
    console.error("[leads] submit_lead failed:", error.code, error.message);
    return { status: "error", message: genericError(phone), values };
  }

  const lead: LeadForEmail = { id: String(id), type, ...parsed.data, source_page: tracking.source_page };
  // Send emails after the response so the visitor isn't kept waiting.
  after(async () => {
    await Promise.allSettled([sendTeamNotification(lead), sendVisitorConfirmation(lead)]);
  });

  return { status: "success", message: successMessage };
}

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  return submit("contact", contactSchema, ["name", "email", "phone", "company", "service_interest", "message"], formData);
}

export async function submitConsultation(_prev: FormState, formData: FormData): Promise<FormState> {
  return submit(
    "consultation",
    consultationSchema,
    [
      "name",
      "email",
      "phone",
      "company",
      "job_title",
      "service_interest",
      "preferred_date",
      "preferred_time",
      "meeting_mode",
      "message",
    ],
    formData,
  );
}
