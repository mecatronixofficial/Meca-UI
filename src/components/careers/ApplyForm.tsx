"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown, FileText, Loader2, Mail, MessageCircle, Upload, X } from "lucide-react";
import {
  applicationErrors,
  applicationSchema,
  experienceOptions,
  MAX_RESUME_LABEL,
  noticeOptions,
  resumeError,
  type ApplicationField,
  type ApplicationInput,
} from "../../lib/careers";
import { cn } from "../../lib/cn";

type Status = "idle" | "submitting" | "success" | "error";
type TextField = Exclude<ApplicationField, "resume">;

const empty: Record<TextField, string> = { name: "", email: "", phone: "", city: "", experience: "", noticePeriod: "", portfolioUrl: "", coverLetter: "" };
const ORDER: ApplicationField[] = ["name", "email", "phone", "city", "experience", "noticePeriod", "portfolioUrl", "resume", "coverLetter"];

const inputBase =
  "block w-full rounded-xl border bg-white px-4 text-[16px] text-surface placeholder:text-muted-ink/60 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4 disabled:opacity-60";

const formatSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

/**
 * Job application form. Saves to mec-api through /api/careers/apply; the team sees it in the
 * admin panel and both sides get an email. `role` is omitted for a general application.
 */
export function ApplyForm({ role, email, whatsapp }: { role?: { id: string; title: string }; email: string; whatsapp: string }) {
  const [values, setValues] = useState(empty);
  const [resume, setResume] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<ApplicationField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState(false);
  const startedAt = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const id = (name: string) => `apply-${name}`;
  const roleTitle = role?.title ?? "a future role";
  const busy = status === "submitting";

  const set = (field: TextField) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const chooseFile = (file: File | null) => {
    const problem = resumeError(file);
    setErrors((er) => ({ ...er, resume: problem ?? undefined }));
    setResume(problem ? null : file);
    if (problem && fileInput.current) fileInput.current.value = "";
  };

  const clearFile = () => {
    setResume(null);
    if (fileInput.current) fileInput.current.value = "";
  };

  const payload = (): ApplicationInput => ({
    ...values,
    jobOpeningId: role?.id ?? "",
    website: honeypot.current?.value ?? "",
    startedAt: startedAt.current,
  });

  function focusFirstError(errs: Partial<Record<ApplicationField, string>>) {
    const first = ORDER.find((k) => errs[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#${id(first)}`)?.focus();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;

    const check = applicationSchema.safeParse(payload());
    const fileProblem = resumeError(resume);
    if (!check.success || fileProblem) {
      const errs = { ...(check.success ? {} : applicationErrors(check.error)), ...(fileProblem ? { resume: fileProblem } : {}) };
      setErrors(errs);
      focusFirstError(errs);
      return;
    }

    const body = new FormData();
    for (const [key, value] of Object.entries(payload())) body.append(key, String(value));
    if (resume) body.append("resume", resume, resume.name);

    setStatus("submitting");
    setMessage("");
    setFallback(false);
    try {
      const res = await fetch("/api/careers/apply", { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: typeof errors; fallback?: boolean };
      if (res.ok && data.ok) {
        setStatus("success");
        formRef.current?.closest("section, aside, div")?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (data.fields) {
        setErrors(data.fields);
        focusFirstError(data.fields);
      }
      setMessage(data.error ?? "Something went wrong. Please try again.");
      setFallback(Boolean(data.fallback) || res.status >= 500);
      setStatus("error");
    } catch {
      setMessage("We couldn't reach the server. Please check your connection and try again.");
      setFallback(true);
      setStatus("error");
    }
  }

  // Pre-filled fallback so nothing typed is lost if online delivery fails
  const fallbackText = [
    `Application: ${roleTitle}`,
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    values.city ? `City: ${values.city}` : null,
    values.experience ? `Experience: ${values.experience}` : null,
    values.noticePeriod ? `Can join: ${values.noticePeriod}` : null,
    values.portfolioUrl ? `Portfolio: ${values.portfolioUrl}` : null,
    "",
    values.coverLetter,
    "",
    "(I'll attach my CV.)",
  ]
    .filter((line) => line !== null)
    .join("\n");

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start rounded-panel border border-line bg-white p-7 shadow-soft sm:p-10">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 aria-hidden className="size-7" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-surface">
          Thank you, {values.name.split(" ")[0]}. Your application is in.
        </h3>
        <p className="mt-3 max-w-lg text-[15.5px] leading-relaxed text-muted-ink">
          We&apos;ve received your application for <strong className="font-medium text-surface">{roleTitle}</strong> and sent a confirmation to{" "}
          <strong className="font-medium text-surface">{values.email}</strong>. If your profile is a good fit, we&apos;ll call you within 5 working days.
        </p>
        {!resume && (
          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi Mecatronix, I've just applied for ${roleTitle} on your website (${values.name}). Sharing my CV here.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 font-medium text-accent-ink underline underline-offset-4"
          >
            <MessageCircle aria-hidden className="size-4" /> Share your CV on WhatsApp
          </a>
        )}
        <Link href="/careers#open-roles" className="mt-6 text-[15px] font-medium text-accent-ink underline-offset-4 hover:underline">
          See other open roles
        </Link>
      </div>
    );
  }

  const field = (name: TextField) => ({
    id: id(name),
    name,
    value: values[name],
    onChange: set(name),
    disabled: busy,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id(name)}-error` : undefined,
    className: cn(
      inputBase,
      errors[name] ? "border-red-400 focus:border-red-500 focus:ring-red-100" : "border-line-strong focus:border-accent focus:ring-accent/15",
    ),
  });

  const label = (name: ApplicationField, text: string, optional?: boolean) => (
    <label htmlFor={id(name)} className="mb-2 flex items-baseline justify-between text-[14.5px] font-medium text-surface">
      {text}
      {optional && <span className="text-[12.5px] font-normal text-muted-ink">Optional</span>}
    </label>
  );

  const error = (name: ApplicationField) =>
    errors[name] && (
      <p id={`${id(name)}-error`} className="mt-2 flex items-center gap-1.5 text-[13.5px] text-red-600">
        <AlertCircle aria-hidden className="size-3.5 shrink-0" /> {errors[name]}
      </p>
    );

  const select = (name: "experience" | "noticePeriod", text: string, options: string[], placeholder: string) => (
    <div>
      {label(name, text, true)}
      <div className="relative">
        <select {...field(name)} className={cn(field(name).className, "h-12 appearance-none pr-10", !values[name] && "text-muted-ink/70")}>
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-ink" />
      </div>
      {error(name)}
    </div>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative rounded-panel border border-line bg-white p-5 shadow-soft sm:p-8" aria-describedby="apply-form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          {label("name", "Full name")}
          <input {...field("name")} type="text" autoComplete="name" required className={cn(field("name").className, "h-12")} />
          {error("name")}
        </div>
        <div>
          {label("email", "Email")}
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" required className={cn(field("email").className, "h-12")} />
          {error("email")}
        </div>
        <div>
          {label("phone", "Phone / WhatsApp")}
          <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" required placeholder="+91" className={cn(field("phone").className, "h-12")} />
          {error("phone")}
        </div>
        <div>
          {label("city", "Current city", true)}
          <input {...field("city")} type="text" autoComplete="address-level2" placeholder="e.g. Coimbatore" className={cn(field("city").className, "h-12")} />
          {error("city")}
        </div>
        {select("experience", "Experience", experienceOptions, "Select experience")}
        {select("noticePeriod", "Can join", noticeOptions, "Select notice period")}
        <div>
          {label("portfolioUrl", "LinkedIn / portfolio", true)}
          <input {...field("portfolioUrl")} type="url" inputMode="url" placeholder="https://" className={cn(field("portfolioUrl").className, "h-12")} />
          {error("portfolioUrl")}
        </div>

        <div className="sm:col-span-2">
          {label("resume", "CV / résumé (PDF)", true)}
          <input
            ref={fileInput}
            id={id("resume")}
            name="resume"
            type="file"
            accept="application/pdf,.pdf"
            disabled={busy}
            className="sr-only"
            aria-invalid={errors.resume ? true : undefined}
            aria-describedby={errors.resume ? `${id("resume")}-error` : `${id("resume")}-hint`}
            onChange={(e) => chooseFile(e.target.files?.[0] ?? null)}
          />
          {resume ? (
            <div className="flex items-center gap-3 rounded-xl border border-line-strong bg-paper px-4 py-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-ink">
                <FileText aria-hidden className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[14.5px] font-medium text-surface">{resume.name}</span>
                <span className="block text-[12.5px] text-muted-ink">{formatSize(resume.size)}</span>
              </span>
              <button
                type="button"
                onClick={clearFile}
                disabled={busy}
                className="flex size-9 items-center justify-center rounded-full text-muted-ink transition-colors hover:bg-white hover:text-surface"
                aria-label="Remove CV"
              >
                <X aria-hidden className="size-4" />
              </button>
            </div>
          ) : (
            <label
              htmlFor={id("resume")}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                chooseFile(e.dataTransfer.files?.[0] ?? null);
              }}
              className={cn(
                "flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors",
                errors.resume ? "border-red-300 bg-red-50/40" : dragging ? "border-accent bg-accent-soft" : "border-line-strong hover:border-accent hover:bg-paper",
              )}
            >
              <Upload aria-hidden className="size-5 text-accent" />
              <span className="text-[14.5px] font-medium text-surface">
                <span className="text-accent-ink underline underline-offset-2">Choose a file</span> or drag it here
              </span>
              <span id={`${id("resume")}-hint`} className="text-[12.5px] text-muted-ink">
                PDF, up to {MAX_RESUME_LABEL}. No CV yet? You can share it later on WhatsApp.
              </span>
            </label>
          )}
          {error("resume")}
        </div>

        <div className="sm:col-span-2">
          {label("coverLetter", role ? "Why are you a good fit?" : "Tell us about yourself")}
          <textarea
            {...field("coverLetter")}
            rows={5}
            required
            placeholder={
              role
                ? "Share relevant experience, projects you're proud of, and why this role interests you."
                : "What kind of work do you want to do? Share your skills and anything you've built or designed."
            }
            className={cn(field("coverLetter").className, "resize-y py-3.5 leading-relaxed")}
          />
          <div className="flex items-start justify-between gap-4">
            {error("coverLetter") || <span />}
            <span className="mt-2 font-mono text-[11.5px] text-muted-ink">{values.coverLetter.length}/3000</span>
          </div>
        </div>
      </div>

      {/* Honeypot: visually hidden, skipped by keyboard and assistive tech */}
      <div aria-hidden className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="apply-website">Website</label>
        <input ref={honeypot} id="apply-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-[14.5px] text-red-800">
          <p className="flex items-center gap-2 font-medium">
            <AlertCircle aria-hidden className="size-4 shrink-0" /> {message}
          </p>
          {fallback && (
            <>
              <p className="mt-2 text-red-700">Your details are still here. You can try again, or send them directly:</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(`Application: ${roleTitle}`)}&body=${encodeURIComponent(fallbackText)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-medium text-surface ring-1 ring-red-200 hover:ring-red-300"
                >
                  <Mail aria-hidden className="size-4" /> Send by email
                </a>
                <a
                  href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(fallbackText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-medium text-surface ring-1 ring-red-200 hover:ring-red-300"
                >
                  <MessageCircle aria-hidden className="size-4" /> Send on WhatsApp
                </a>
              </div>
            </>
          )}
        </div>
      )}

      <div className="mt-7 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="apply-form-note" className="max-w-sm text-[13px] leading-relaxed text-muted-ink">
          We use your details only to consider you for roles at Mecatronix. See our{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-surface">
            privacy policy
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={busy}
          className="group inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full bg-accent-strong px-7 text-[15.5px] font-medium text-white shadow-glow transition-[background-color,box-shadow] hover:bg-accent-ink hover:shadow-glow-lg disabled:opacity-70"
        >
          {busy ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Submit application <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {busy ? "Sending your application" : ""}
      </p>
    </form>
  );
}
