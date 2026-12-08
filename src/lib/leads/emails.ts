import "server-only";
import { escapeHtml, sendEmail } from "@/lib/email";
import { getSiteSettings, telHref } from "@/lib/site-settings";
import { meetingModes, serviceOptions, timeSlots } from "./schema";

export type LeadForEmail = {
  id: string;
  type: "contact" | "consultation";
  name: string;
  email: string;
  phone?: string;
  company?: string;
  job_title?: string;
  service_interest?: string;
  message?: string;
  preferred_date?: string;
  preferred_time?: string;
  meeting_mode?: string;
  source_page?: string;
};

const label = (list: readonly { value: string; label: string }[], v?: string) =>
  list.find((o) => o.value === v)?.label ?? v;

function formatDate(iso?: string) {
  if (!iso) return undefined;
  return new Intl.DateTimeFormat("en-KE", { dateStyle: "full", timeZone: "Africa/Nairobi" }).format(
    new Date(`${iso}T12:00:00+03:00`),
  );
}

function rows(lead: LeadForEmail): [string, string | undefined][] {
  return [
    ["Name", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Organisation", lead.company],
    ["Job title", lead.job_title],
    ["Service", label(serviceOptions, lead.service_interest)],
    ["Preferred date", formatDate(lead.preferred_date)],
    ["Preferred time", label(timeSlots, lead.preferred_time)],
    ["Meeting", label(meetingModes, lead.meeting_mode)],
    ["Message", lead.message],
    ["Sent from", lead.source_page],
  ];
}

const shell = (body: string) => `<!doctype html><html><body style="margin:0;background:#f7f7f7;font-family:Arial,Helvetica,sans-serif;color:#333">
<div style="max-width:600px;margin:0 auto;padding:24px">
<div style="background:#23282b;color:#fff;padding:16px 24px;border-radius:8px 8px 0 0;font-weight:bold;font-size:18px">Ilkerin <span style="color:#ff6716">Consulting</span></div>
<div style="background:#fff;padding:24px;border-radius:0 0 8px 8px;border:1px solid #e2e2e2;border-top:0">${body}</div>
</div></body></html>`;

/** Notification to the Ilkerin team. Reply-to is the visitor, so "Reply" answers them directly. */
export async function sendTeamNotification(lead: LeadForEmail) {
  const to = (process.env.LEADS_NOTIFY_EMAIL ?? "info@ilkerinconsulting.com").split(",").map((s) => s.trim());
  const kind = lead.type === "consultation" ? "Free consultation request" : "New website enquiry";
  const filled = rows(lead).filter(([, v]) => v);
  const table = filled
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#6b6b6b;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(v!)}</td></tr>`,
    )
    .join("");
  const html = shell(
    `<h1 style="margin:0 0 16px;font-size:20px;color:#23282b">${kind}</h1><table style="border-collapse:collapse;font-size:14px">${table}</table>` +
      `<p style="margin-top:24px;font-size:13px;color:#6b6b6b">Reply to this email to answer ${escapeHtml(lead.name)} directly. Lead ID: ${lead.id}</p>`,
  );
  const text = `${kind}\n\n${filled.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nLead ID: ${lead.id}`;
  return sendEmail({
    to,
    subject: `${kind}: ${lead.name}${lead.company ? ` (${lead.company})` : ""}`,
    html,
    text,
    replyTo: lead.email,
  });
}

/** Confirmation to the person who filled in the form. */
export async function sendVisitorConfirmation(lead: LeadForEmail) {
  const first = lead.name.split(/\s+/)[0];
  const phone = (await getSiteSettings()).settings.primaryPhone;
  const isConsult = lead.type === "consultation";
  const intro = isConsult
    ? "Thank you for requesting a free consultation. A member of our team will contact you within one working day to confirm the date and time."
    : "Thank you for getting in touch. A member of our team will reply within one working day.";
  const details = isConsult
    ? `<p style="font-size:14px;color:#6b6b6b">You asked for: ${escapeHtml(label(serviceOptions, lead.service_interest) ?? "")}, ${escapeHtml(formatDate(lead.preferred_date) ?? "")}, ${escapeHtml(label(timeSlots, lead.preferred_time) ?? "")}, ${escapeHtml(label(meetingModes, lead.meeting_mode) ?? "")}.</p>`
    : "";
  const html = shell(
    `<p style="font-size:16px">Dear ${escapeHtml(first)},</p><p style="font-size:16px;line-height:1.5">${intro}</p>${details}` +
      `<p style="font-size:16px;line-height:1.5">If it's urgent, call us on <a href="${telHref(phone)}" style="color:#c9431a">${escapeHtml(phone)}</a>.</p>` +
      `<p style="font-size:16px">Kind regards,<br>Ilkerin Consulting</p>`,
  );
  const text = `Dear ${first},\n\n${intro}\n\nIf it's urgent, call us on ${phone}.\n\nKind regards,\nIlkerin Consulting`;
  return sendEmail({
    to: lead.email,
    subject: isConsult ? "We've received your consultation request" : "We've received your message",
    html,
    text,
    replyTo: process.env.LEADS_REPLY_TO ?? "info@ilkerinconsulting.com",
  });
}
