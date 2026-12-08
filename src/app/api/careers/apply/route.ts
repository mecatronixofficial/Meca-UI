import { NextRequest, NextResponse } from "next/server";
import { createRateLimiter } from "../../../../lib/rate-limit";
import { applicationErrors, applicationSchema, MAX_RESUME_BYTES, resumeError } from "../../../../lib/careers";
import { forwardApplicationToBackend } from "../../../../lib/backend";

/**
 * Job application endpoint (POST /api/careers/apply, multipart/form-data).
 *
 * Validates the form and the CV (a real PDF, at most MAX_RESUME_BYTES), then saves it in
 * mec-api (/job-application/apply), which stores the CV, shows the application in the admin
 * panel (Careers → Applications) and emails the team and the applicant.
 */

const MIN_FILL_MS = 3000;
const allowRequest = createRateLimiter(5, 15 * 60 * 1000);

const text = (form: FormData, key: string) => {
  const value = form.get(key);
  return typeof value === "string" ? value : "";
};

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!allowRequest(ip)) {
    return NextResponse.json({ error: "Too many applications from this connection. Please try again later, or email us your CV." }, { status: 429 });
  }
  // CV plus fields; refuse anything far larger before reading it
  if (Number(request.headers.get("content-length")) > MAX_RESUME_BYTES + 64 * 1024) {
    return NextResponse.json({ error: "Your CV is too large.", fields: { resume: "Your CV must be 4 MB or smaller." } }, { status: 413 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = applicationSchema.safeParse({
    jobOpeningId: text(form, "jobOpeningId"),
    name: text(form, "name"),
    email: text(form, "email"),
    phone: text(form, "phone"),
    city: text(form, "city"),
    experience: text(form, "experience"),
    noticePeriod: text(form, "noticePeriod"),
    portfolioUrl: text(form, "portfolioUrl"),
    coverLetter: text(form, "coverLetter"),
    website: text(form, "website"),
    startedAt: Number(text(form, "startedAt")),
  });
  if (!parsed.success) {
    // A filled honeypot means a bot: respond as if it worked, save nothing
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: "Please check the highlighted fields.", fields: applicationErrors(parsed.error) }, { status: 422 });
  }
  const data = parsed.data;
  if (Date.now() - data.startedAt < MIN_FILL_MS) return NextResponse.json({ error: "Please wait a moment, then send your application again." }, { status: 429 });

  const upload = form.get("resume");
  const resume = upload instanceof File && upload.size > 0 ? upload : null;
  const fileProblem = resumeError(resume);
  // Check the content too: a renamed file is not a PDF (mec-api checks again)
  const bytes = resume ? new Uint8Array(await resume.slice(0, 5).arrayBuffer()) : null;
  const notPdf = bytes && new TextDecoder().decode(bytes) !== "%PDF-";
  if (fileProblem || notPdf) {
    const message = fileProblem ?? "That file isn't a PDF. Please export your CV as a PDF and try again.";
    return NextResponse.json({ error: message, fields: { resume: message } }, { status: 422 });
  }

  // Field names mec-api expects
  const outgoing = new FormData();
  if (data.jobOpeningId) outgoing.append("job_opening_id", data.jobOpeningId);
  outgoing.append("name", data.name);
  outgoing.append("email", data.email);
  outgoing.append("phone", data.phone);
  if (data.city) outgoing.append("city", data.city);
  if (data.experience) outgoing.append("experience", data.experience);
  if (data.noticePeriod) outgoing.append("notice_period", data.noticePeriod);
  if (data.portfolioUrl) outgoing.append("portfolio_url", data.portfolioUrl);
  outgoing.append("cover_letter", data.coverLetter);
  if (resume) outgoing.append("resume", resume, resume.name || "cv.pdf");

  const result = await forwardApplicationToBackend(outgoing);
  if (result.status === "sent") return NextResponse.json({ ok: true, id: result.id });
  if (result.status === "rejected") return NextResponse.json({ error: result.error }, { status: 422 });

  // "skipped": no API URL configured in production. The form then offers email/WhatsApp instead.
  return NextResponse.json(
    {
      error: result.status === "skipped" ? "Online applications are temporarily unavailable." : "We couldn't send your application just now.",
      fallback: true,
    },
    { status: result.status === "skipped" ? 503 : 502 },
  );
}
