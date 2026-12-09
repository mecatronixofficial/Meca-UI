import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { footerNav } from "../../data/navigation";
import { site } from "../../lib/site";
import { getSiteContact } from "../../lib/site-contact.server";
import { AnalyticsPreferences } from "../seo/LeadAnalytics";
import { cn } from "../../lib/cn";
import { Container } from "../ui/Container";
import { Logo } from "../ui/Logo";
import { SocialIcon } from "../ui/SocialIcon";
import { StudioClock } from "./StudioClock";
import { ShowOn } from "./HideOn";
import contactStyles from "./footer-contact.module.css";
import { whatsappLink } from "@/lib/site-contact";

/* All footer motion is CSS (transitions plus the marquee/spin keyframes in globals.css). */

const WORDMARK = "MECATRONIX".split("");

/** The only pages whose footer shows the services strip and the contact bar. */
const FULL_FOOTER_PATHS = ["/", "/about"];

/** Endless strip of service names; pauses while hovered. */
function ServiceMarquee() {
  return (
    <div className="group/marquee relative flex overflow-hidden border-b border-line py-3.5 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] sm:py-4 lg:py-5">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1 || undefined}
          className="flex shrink-0 items-center gap-5 pr-5 motion-safe:animate-marquee group-hover/marquee:[animation-play-state:paused] sm:gap-7 sm:pr-7 lg:gap-9 lg:pr-9"
        >
          {footerNav.services.map((s, i) => (
            <li key={s.href} className="flex items-center gap-5 sm:gap-7 lg:gap-9">
              <Link
                href={s.href}
                tabIndex={copy === 1 ? -1 : undefined}
                className={cn(
                  "whitespace-nowrap font-display text-[clamp(0.95rem,0.8rem+0.75vw,1.4rem)] font-semibold leading-none tracking-[-0.035em] transition-[color,-webkit-text-stroke-color] duration-300",
                  i % 2
                    ? "text-transparent [-webkit-text-stroke:1px_var(--color-accent)] hover:text-accent"
                    : "text-ink hover:text-accent",
                )}
              >
                {s.label}
              </Link>
              <Image src={site.logo} alt="" width={site.logoWidth} height={site.logoHeight} sizes="20px" className="h-3.5 w-auto opacity-90 sm:h-4 lg:h-5" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

function FooterColumn({ index, title, links }: { index: string; title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-label flex items-center gap-2 text-muted">
        <span className="text-accent-ink">{index}</span>
        {title}
      </h2>
      <ul className="mt-6 space-y-3.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group inline-flex items-center text-[15px] text-surface/80 transition-colors hover:text-ink">
              <span aria-hidden className="h-px w-0 bg-accent transition-[width,margin] duration-300 group-hover:mr-2 group-hover:w-3" />
              {l.label}
              <ArrowUpRight
                aria-hidden
                className="ml-1 size-3.5 -translate-x-1 text-accent opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One line of the footer contact list: icon + text, optionally a link. */
function ContactLine({ icon: Icon, href, external, children }: { icon: typeof Phone; href?: string; external?: boolean; children: React.ReactNode }) {
  const body = (
    <>
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" />
      <span className="min-w-0 leading-relaxed [overflow-wrap:anywhere]">{children}</span>
    </>
  );
  return (
    <li>
      {href ? (
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group inline-flex items-start gap-3 transition-colors hover:text-accent-ink">
          {body}
        </a>
      ) : (
        <span className="inline-flex items-start gap-3">{body}</span>
      )}
    </li>
  );
}

/**
 * Name, address, phone and email as plain, server-rendered text on every page,
 * so visitors and search engines (Google Business profile matching) always see them.
 */
function ContactDetails({ contact }: { contact: Awaited<ReturnType<typeof getSiteContact>> }) {
  const phones = contact.phones.length ? contact.phones : [{ label: "Phone", display: contact.phoneDisplay, tel: contact.phone, whatsapp: false }];
  return (
    <address className="mt-8 not-italic">
      <p className="text-[15px] font-semibold text-ink">{site.legalName}</p>
      <ul className="mt-4 space-y-3 text-[14.5px] text-surface">
        <ContactLine icon={MapPin} href={contact.address.mapsUrl} external>
          {contact.address.full}
        </ContactLine>
        {phones.map((p) => (
          <ContactLine key={p.tel} icon={Phone} href={`tel:${p.tel}`}>
            {p.display}
          </ContactLine>
        ))}
        <ContactLine icon={Mail} href={`mailto:${contact.email}`}>
          {contact.email}
        </ContactLine>
      </ul>
    </address>
  );
}

function ContactTile({
  href,
  icon: Icon,
  label,
  value,
  motion,
  external,
}: {
  href: string;
  icon: typeof Phone;
  label: string;
  value: string;
  motion: "plane" | "ring" | "typing";
  external?: boolean;
}) {
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={contactStyles.tile}>
      <span aria-hidden className={cn(contactStyles.icon, motion !== "typing" && contactStyles[motion])}>
        <Icon className="size-4" strokeWidth={2} />
        {motion === "typing" && (
          <span className={contactStyles.typing}>
            <i />
            <i />
            <i />
          </span>
        )}
      </span>
      <ArrowUpRight aria-hidden className={cn(contactStyles.arrow, "size-4")} />
      <span className="min-w-0 leading-tight">
        <span className={cn(contactStyles.label, "block font-mono text-[10px] uppercase tracking-[0.16em]")}>{label}</span>
        <span className="mt-1 block text-[13.5px] font-semibold [overflow-wrap:anywhere]">{value}</span>
      </span>
    </a>
  );
}

/** Logo seal under the wordmark: the mark in a white disc, ringed by slowly turning text. */
function LogoSeal() {
  return (
    <Link
      href="/"
      aria-label="MECATRONIX  SOFTWARE DEVELOPMENT  home"
      className="group relative flex size-32 items-center justify-center text-muted md:size-36 transition-colors duration-500 hover:text-accent-ink"
    >
      <svg viewBox="0 0 120 120" aria-hidden className="absolute inset-0 size-full motion-safe:animate-spin-slow">
        <defs>
          <path id="footer-seal-ring" d="M60 60 m-49 0 a49 49 0 1 1 98 0 a49 49 0 1 1 -98 0" />
        </defs>
        <text fontSize="8.6" className="fill-current font-mono uppercase">
          <textPath href="#footer-seal-ring" textLength="306" lengthAdjust="spacing">
            Mecatronix • Software Development •
          </textPath>
        </text>
      </svg>
      <span aria-hidden className="absolute inset-0 scale-125 rounded-full glow-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="relative flex size-[76px] items-center justify-center rounded-full bg-white shadow-lift md:size-[86px] ring-1 ring-line transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110 group-hover:shadow-glow group-hover:ring-accent/40">
        <Image src={site.logo} alt="" width={site.logoWidth} height={site.logoHeight} sizes="40px" className="h-10 w-auto transition-transform duration-500 group-hover:-translate-y-0.5 md:h-11" />
      </span>
    </Link>
  );
}

export default async function Footer() {
  // Managed in the admin panel (Contact details)
  const contact = await getSiteContact();
  const { socialLinks } = contact;
  const year = new Date().getFullYear();

  return (
    // content-visibility (as on the page sections): the browser skips laying out and painting the
    // footer until it nears the screen, which takes real work off every page's first load
    <footer className="relative isolate overflow-hidden border-t border-line bg-white text-ink [contain-intrinsic-size:auto_1100px] [content-visibility:auto]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute -top-48 right-[-10%] -z-10 h-[480px] w-[680px] glow-accent opacity-70" />
      <div aria-hidden className="pointer-events-none absolute bottom-24 left-[-12%] -z-10 h-[420px] w-[560px] glow-wine motion-safe:animate-float" />

      {/* Services strip and contact bar: home and about only */}
      <ShowOn paths={FULL_FOOTER_PATHS}>
        <ServiceMarquee />
      </ShowOn>

      <Container className="pt-10 lg:pt-14">
        <ShowOn paths={FULL_FOOTER_PATHS}>
          <div className="border-b border-line pb-8 lg:pb-10">
            <div className={cn(contactStyles.panel, "grid gap-5 p-5 sm:p-6 lg:grid-cols-[1fr_1.9fr] lg:items-center lg:gap-8 lg:px-7 lg:py-6")}>
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[11.5px] text-white/75">
                  <span className="relative flex size-2 shrink-0">
                    <span className="absolute inset-0 rounded-full bg-accent-glow motion-safe:animate-ping" />
                    <span className="relative size-2 rounded-full bg-accent-glow" />
                  </span>
                  We usually reply within a day
                </p>
                <p className="mt-3 font-display text-[clamp(1.3rem,1.05rem+0.9vw,1.7rem)] font-semibold leading-[1.12] tracking-[-0.03em] [text-wrap:balance]">
                  Let&apos;s talk about <span className="text-accent-glow">your project.</span>
                </p>
                <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-white/60">
                  Pick whichever is easiest: send an email, give us a call or message us on WhatsApp.
                </p>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-3">
                <ContactTile href={`mailto:${contact.email}`} icon={Send} label="Email us" value={contact.email} motion="plane" />
                <ContactTile href={`tel:${contact.phone}`} icon={Phone} label="Call us" value={contact.phoneDisplay} motion="ring" />
                <ContactTile href={whatsappLink(contact)} icon={MessageCircle} label="WhatsApp" value="Chat with our team" motion="typing" external />
              </div>
            </div>
          </div>
        </ShowOn>
        {/* Brand + navigation */}
        <div className="grid gap-10 py-10 lg:grid-cols-12 lg:gap-10 lg:py-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-ink">
              A software engineering studio in Coimbatore, building websites, applications and business systems for
              companies in India and abroad.
            </p>

            <ContactDetails contact={contact} />

            {socialLinks.length > 0 && (
              <ul className="mt-8 flex items-center gap-2" aria-label="Social media">
                {socialLinks.map((s) => (
                  <li key={s.key}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Mecatronix on ${s.label}`}
                      className="flex size-11 items-center justify-center rounded-full border border-line-strong text-surface/70 transition-[background-color,border-color,color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-white hover:shadow-glow"
                    >
                      <SocialIcon name={s.key} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid gap-12 sm:grid-cols-[1fr_1fr_1.35fr] sm:gap-10 lg:col-span-7 lg:col-start-6">
            <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:col-span-2">
              <FooterColumn index="01" title="Services" links={footerNav.services} />
              <FooterColumn index="02" title="Company" links={footerNav.company} />
            </nav>
            <div>
              <h2 className="text-label flex items-center gap-2 text-muted">
                <span className="text-accent-ink">03</span>
                Studio
              </h2>
              <StudioClock className="mt-6 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lift" />
              {contact.googleProfileUrl && (
                <a
                  href={contact.googleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-[13.5px] font-medium text-accent-ink underline-offset-4 hover:underline"
                >
                  See us on Google Maps
                  <ArrowUpRight aria-hidden className="size-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </Container>

      {/* Oversized wordmark: each letter lifts and turns red under the cursor */}
      <div aria-hidden className="select-none overflow-hidden px-2">
        <p className="flex justify-center font-display text-[17vw] font-semibold leading-[0.85] tracking-[-0.06em]">
          {WORDMARK.map((ch, i) => (
            <span
              key={i}
              className="inline-block bg-[linear-gradient(180deg,rgb(225_6_0/0.2),rgb(225_6_0/0.03)_85%)] bg-clip-text text-transparent transition-[transform,color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-[0.07em] hover:text-accent"
            >
              {ch}
            </span>
          ))}
        </p>
      </div>

      {/* Bottom bar; from md up the logo seal sits on its top edge */}
      <div className="relative border-t border-line bg-white">
        <div className="flex justify-center pt-8 md:absolute md:left-1/2 md:top-0 md:z-10 md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-full md:bg-white md:pt-0">
          <LogoSeal />
        </div>
        <Container className="grid gap-4 pb-6 pt-6 text-center text-sm text-muted md:grid-cols-[1fr_10rem_1fr] md:items-center md:gap-8 md:pt-6 md:text-left">
          <p>
            © {year} {site.legalName}.
            <span className="block text-[12.5px] md:mt-0.5">All rights reserved · Engineered in Coimbatore, India</span>
          </p>
          <span aria-hidden className="hidden md:block" />
          <div className="flex shrink-0 items-center justify-center gap-6 whitespace-nowrap md:justify-end">
            <Link href="/privacy" className="transition-colors hover:text-accent-ink">Privacy Policy</Link>
            <AnalyticsPreferences />
            <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-accent-ink">
              Back to top
              <span className="flex size-8 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,color] duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <ArrowUp aria-hidden className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
              </span>
            </a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
