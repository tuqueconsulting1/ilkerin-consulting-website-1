import { z } from "zod";
import { services } from "@/content/site";

export const serviceOptions = [
  ...services.map((s) => ({ value: s.slug, label: s.title })),
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const meetingModes = [
  { value: "video", label: "Video call" },
  { value: "phone", label: "Phone call" },
  { value: "in_person", label: "In person (Nairobi office)" },
] as const;

export const timeSlots = [
  { value: "morning", label: "Morning (9am to 12pm)" },
  { value: "afternoon", label: "Afternoon (12pm to 3pm)" },
  { value: "late_afternoon", label: "Late afternoon (3pm to 5pm)" },
] as const;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { error: `Keep this under ${max} characters.` })
    .optional()
    .transform((v) => (v ? v : undefined));

const serviceValues = serviceOptions.map((o) => o.value) as [string, ...string[]];

const base = {
  name: z
    .string()
    .trim()
    .min(2, { error: "Enter your full name." })
    .max(120, { error: "Keep your name under 120 characters." }),
  email: z.email({ error: "Enter a valid email address, like name@company.com." }).max(254),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .refine((v) => !v || /^\+?[\d\s()-]{7,20}$/.test(v), {
      error: "Enter a valid phone number, like +254 712 345 678.",
    })
    .transform((v) => (v ? v : undefined)),
  company: optionalText(160),
  service_interest: z.enum(serviceValues).optional().or(z.literal("").transform(() => undefined)),
};

// Last in each schema so the error summary follows the on-screen order.
const consent = z.literal("on", { error: "Please agree to the privacy policy so we can contact you." });

export const contactSchema = z.object({
  ...base,
  message: z
    .string()
    .trim()
    .min(10, { error: "Tell us a little more (at least 10 characters)." })
    .max(5000, { error: "Keep your message under 5,000 characters." }),
  consent,
});

/** Today's date in Nairobi as YYYY-MM-DD. */
export function todayInNairobi(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Nairobi" }).format(now);
}

export const consultationSchema = z.object({
  ...base,
  phone: base.phone.refine((v) => Boolean(v), { error: "Enter a phone number so we can confirm the time." }),
  company: z.string().trim().min(2, { error: "Enter your organisation's name." }).max(160),
  job_title: optionalText(120),
  service_interest: z.enum(serviceValues, { error: "Choose the area you'd like to discuss." }),
  preferred_date: z.iso
    .date({ error: "Choose a preferred date." })
    .refine((d) => d > todayInNairobi(), { error: "Choose a date from tomorrow onwards." }),
  preferred_time: z.enum(["morning", "afternoon", "late_afternoon"], { error: "Choose a preferred time." }),
  meeting_mode: z.enum(["video", "phone", "in_person"], { error: "Choose how you'd like to meet." }),
  message: optionalText(5000),
  consent,
});

export type FieldErrors = Partial<Record<string, string>>;

export type FormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: FieldErrors; values?: Record<string, string> };

export const initialFormState: FormState = { status: "idle" };
