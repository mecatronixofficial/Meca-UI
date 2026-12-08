import * as z from "zod/mini";

/** Shared by the apply form (client) and /api/careers/apply (server). mec-api validates again. */

/** Vercel caps a request body at 4.5 MB, so a CV stays under that with room for the fields. */
export const MAX_RESUME_BYTES = 4 * 1024 * 1024;
export const MAX_RESUME_LABEL = "4 MB";

export const experienceOptions = ["Fresher", "Less than 1 year", "1–3 years", "3–5 years", "5+ years"];
export const noticeOptions = ["Immediate", "15 days", "30 days", "60 days", "90 days", "Currently studying"];

const optional = (max: number, message: string) => z.string().check(z.trim(), z.maxLength(max, message));
const pick = (options: string[], message: string) =>
  z.string().check(z.trim(), z.refine((v) => v === "" || options.includes(v), message));

export const applicationSchema = z.object({
  /** mec-api id of the role; empty for a general application. */
  jobOpeningId: z.string().check(z.trim(), z.refine((v) => v === "" || /^[0-9a-f-]{36}$/i.test(v), "Unknown role.")),
  name: z.string().check(z.trim(), z.minLength(2, "Please enter your full name."), z.maxLength(100, "That name is too long.")),
  email: z.string().check(z.trim(), z.maxLength(200, "That email is too long."), z.email("Please enter a valid email address.")),
  phone: z.string().check(z.trim(), z.refine((v) => /^\+?[\d\s()-]{7,20}$/.test(v), "Please enter a valid phone number.")),
  city: optional(100, "That city name is too long."),
  experience: pick(experienceOptions, "Please choose your experience."),
  noticePeriod: pick(noticeOptions, "Please choose when you can join."),
  portfolioUrl: z.string().check(
    z.trim(),
    z.maxLength(300, "That link is too long."),
    z.refine((v) => v === "" || /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(v), "Please enter a full link starting with https://"),
  ),
  coverLetter: z
    .string()
    .check(
      z.trim(),
      z.minLength(20, "Please tell us a little more — at least 20 characters."),
      z.maxLength(3000, "Please keep this under 3,000 characters."),
    ),
  /** Honeypot: hidden from people, often filled in by bots */
  website: z._default(z.string().check(z.maxLength(0)), ""),
  /** When the form was rendered (ms since epoch), for a minimum-fill-time check */
  startedAt: z.number().check(z.int(), z.nonnegative()),
});

export type ApplicationInput = z.input<typeof applicationSchema>;
export type ApplicationData = z.output<typeof applicationSchema>;
export type ApplicationField = "name" | "email" | "phone" | "city" | "experience" | "noticePeriod" | "portfolioUrl" | "coverLetter" | "resume";

export function applicationErrors(error: { issues: { path: PropertyKey[]; message: string }[] }): Partial<Record<ApplicationField, string>> {
  const out: Partial<Record<ApplicationField, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ApplicationField;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

/** A CV problem in words, or null when it's fine (or not attached). Checks the real content on the server. */
export function resumeError(file: { size: number; name: string; type: string } | null): string | null {
  if (!file || file.size === 0) return null;
  if (file.size > MAX_RESUME_BYTES) return `Your CV must be ${MAX_RESUME_LABEL} or smaller.`;
  if (!/\.pdf$/i.test(file.name) && file.type !== "application/pdf") return "Please attach your CV as a PDF.";
  return null;
}
