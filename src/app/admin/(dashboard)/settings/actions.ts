"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { dbErrorMessage, fail, formObject, nullable, ok, optionalText, zodFail, type ActionState } from "@/lib/admin/form";
import { refreshPublic } from "@/lib/admin/refresh";
import { socialNetworks } from "@/lib/site-settings";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const lines = (v: string) =>
  v
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

const phone = /^\+?[\d\s()-]{7,20}$/;
const https = z.union([z.literal(""), z.url({ protocol: /^https$/, error: "Use a full link starting with https://" })]);

const settingsSchema = z.object({
  company_name: z.string().min(2, { error: "Company name is required." }).max(120),
  tagline: optionalText(200, "The tagline"),
  primary_phone: z.string().regex(phone, { error: "Enter a phone number like +254 712 345 678." }),
  phones: z.string().max(1000).refine((v) => lines(v).every((l) => phone.test(l)), {
    error: "Each line must be one phone number, like +254 712 345 678.",
  }),
  primary_email: z.email({ error: "Enter a valid email address." }),
  emails: z.string().max(2000).refine((v) => lines(v).every((l) => z.email().safeParse(l).success), {
    error: "Each line must be one valid email address.",
  }),
  address: optionalText(300, "The address"),
  map_url: https,
  hero_title: optionalText(120, "The headline"),
  hero_subtitle: optionalText(240, "The sub-headline"),
  ...Object.fromEntries(socialNetworks.map((n) => [`social_${n.key}`, https])),
});

const FIELDS = [
  "company_name", "tagline", "primary_phone", "phones", "primary_email", "emails", "address", "map_url",
  "hero_title", "hero_subtitle", ...socialNetworks.map((n) => `social_${n.key}`),
];

export async function saveSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireAdmin();
  const parsed = settingsSchema.safeParse(formObject(formData, FIELDS));
  if (!parsed.success) return zodFail(parsed.error);
  const v = parsed.data as Record<string, string>;

  const phones = lines(v.phones);
  const emails = lines(v.emails);
  const social = Object.fromEntries(
    socialNetworks.filter((n) => v[`social_${n.key}`]).map((n) => [n.key, v[`social_${n.key}`]]),
  );

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("site_settings")
    .update({
      company_name: v.company_name,
      tagline: nullable(v.tagline),
      primary_phone: v.primary_phone,
      // The main number/email always comes first in the lists shown on the Contact page.
      phones: [v.primary_phone, ...phones.filter((p) => p !== v.primary_phone)],
      primary_email: v.primary_email,
      emails: [v.primary_email, ...emails.filter((e) => e.toLowerCase() !== v.primary_email.toLowerCase())],
      address: nullable(v.address),
      map_url: nullable(v.map_url),
      hero_title: nullable(v.hero_title),
      hero_subtitle: nullable(v.hero_subtitle),
      social_links: social,
      updated_by: user.id,
    })
    .eq("id", 1);
  if (error) return fail(dbErrorMessage(error));

  refreshPublic.settings();
  refresh();
  return ok("Settings saved. The website is updated.");
}
