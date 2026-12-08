import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Check, Clock, GraduationCap, MapPin, MessageCircle, Sparkles, Timer, Users } from "lucide-react";
import { hiringSteps, perks } from "../../data/careers";
import { getJobOpenings } from "../../lib/content";
import { skipImageOptimization } from "../../lib/image";
import { pageMetadata } from "../../lib/seo";
import { whatsappLink } from "../../lib/site-contact";
import { getSiteContact } from "../../lib/site-contact.server";
import { Container } from "../../components/ui/Container";
import { Button } from "../../components/ui/Button";
import { Breadcrumbs } from "../../components/ui/Breadcrumbs";
import { Reveal } from "../../components/animations/Reveal";
import { ApplyForm } from "../../components/careers/ApplyForm";
import styles from "./careers.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Careers — Software Jobs in Coimbatore",
  description:
    "Software, design and sales jobs in Coimbatore. See open roles at Mecatronix, apply online in minutes, and build websites and apps for real businesses.",
  path: "/careers",
  keywords: ["jobs in Coimbatore", "software jobs Coimbatore", "developer jobs Coimbatore", "Mecatronix careers"],
  socialTitle: "Build what's next with Mecatronix",
});

const stagger = (i: number) => ({ "--reveal-delay": `${(i % 3) * 80}ms` }) as CSSProperties;

const facts = [
  { icon: MapPin, label: "On-site", text: "Coimbatore studio" },
  { icon: Timer, label: "3 minutes", text: "to apply online" },
  { icon: Users, label: "5 working days", text: "to hear back" },
];

export default async function CareersPage() {
  // Open roles come from the admin panel (Careers); each has its own page with the apply form
  const [contact, roles] = await Promise.all([getSiteContact(), getJobOpenings()]);
  const hiring = roles.length > 0;

  return (
    <div className={styles.page}>
      <Breadcrumbs crumbs={[{ path: "/careers", label: "Careers" }]} />

      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="careers-title">
        <Container>
          <div className={styles.heroGrid}>
            <Reveal>
              <p className={styles.tag}>
                <i aria-hidden="true" /> {hiring ? <>CAREERS · WE&apos;RE HIRING</> : "CAREERS"}
              </p>
              <h1 id="careers-title" className={styles.title}>
                Build what&apos;s next <span className="text-shimmer">with us.</span>
              </h1>
              <p className={styles.lead}>
                Join a focused team in Coimbatore building websites, business software and apps for real companies. Talk to clients, design
                brands or write the code — and see your work go live.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button href={hiring ? "#open-roles" : "#apply"} arrow>
                  {hiring ? "See open roles" : "Send your application"}
                </Button>
                {hiring && (
                  <span className={styles.count}>
                    <b>{String(roles.length).padStart(2, "0")}</b> open {roles.length === 1 ? "position" : "positions"}
                  </span>
                )}
              </div>
              <ul className={styles.facts}>
                {facts.map(({ icon: Icon, label, text }) => (
                  <li key={label}>
                    <Icon size={16} aria-hidden="true" />
                    <span>
                      <b>{label}</b> {text}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal className={styles.heroMedia} style={{ "--reveal-delay": "120ms" } as CSSProperties}>
              <Image src="/assets/careers/team.jpg" alt="The team planning a project together" fill preload sizes="(min-width: 1024px) 560px, 100vw" className={styles.heroImg} />
              <span className={`${styles.float} ${styles.floatA}`}>
                <MapPin size={15} aria-hidden="true" /> Coimbatore, Tamil Nadu
              </span>
              <span className={`${styles.float} ${styles.floatB}`}>
                <Sparkles size={15} aria-hidden="true" /> Real client projects
              </span>
            </Reveal>
          </div>
          <a href={hiring ? "#open-roles" : "#apply"} className={styles.scroll}>
            <ArrowDown size={14} aria-hidden="true" /> {hiring ? "Scroll to open roles" : "Scroll to apply"}
          </a>
        </Container>
      </section>

      {/* ---------- Open roles: each card opens the role page with its apply form ---------- */}
      <section id="open-roles" className={styles.section} aria-labelledby="roles-title">
        <Container>
          <Reveal className={styles.head}>
            <div>
              <p className={styles.tag}>
                <i aria-hidden="true" /> 01 / OPEN ROLES
              </p>
              <h2 id="roles-title" className={styles.h2}>
                Find your place <span className="text-shimmer">on the team.</span>
              </h2>
            </div>
            {hiring && <p className={styles.headText}>Open a role to read what you&apos;ll do and what we&apos;re looking for, then apply online with your CV.</p>}
          </Reveal>

          {hiring ? (
            <ul className={styles.roleGrid}>
              {roles.map((role, i) => (
                <Reveal as="li" key={role.slug} style={stagger(i)}>
                  <Link href={`/careers/${role.slug}`} className={styles.roleCard} aria-label={`${role.title}: view role and apply`}>
                    <span className={styles.roleMedia}>
                      <Image
                        src={role.image}
                        alt=""
                        fill
                        unoptimized={skipImageOptimization(role.image)}
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className={styles.roleImg}
                      />
                      {role.team && <span className={styles.roleTeam}>{role.team}</span>}
                    </span>
                    <span className={styles.roleBody}>
                      <span className={styles.roleTitle}>{role.title}</span>
                      <span className={styles.meta}>
                        {role.type && (
                          <span>
                            <Clock size={13} aria-hidden="true" /> {role.type}
                          </span>
                        )}
                        {role.location && (
                          <span>
                            <MapPin size={13} aria-hidden="true" /> {role.location}
                          </span>
                        )}
                        {role.experience && (
                          <span>
                            <GraduationCap size={13} aria-hidden="true" /> {role.experience}
                          </span>
                        )}
                      </span>
                      <span className={styles.roleSummary}>{role.summary}</span>
                      <span className={styles.roleMore}>
                        View role & apply
                        <span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                      </span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          ) : (
            <Reveal className={styles.empty}>
              <BriefcaseBusiness size={28} aria-hidden="true" className="mx-auto text-accent" />
              <p className="mt-4 font-display text-xl font-semibold text-ink">No open roles right now</p>
              <p className="mx-auto mt-2 max-w-md text-muted-ink">
                We&apos;re not hiring for a specific role at the moment, but we&apos;re always happy to hear from good people. Send a general
                application and we&apos;ll reach out when something fits.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href="#apply" className={styles.applyPrimary}>
                  Send a general application
                  <span>
                    <ArrowDown size={14} aria-hidden="true" />
                  </span>
                </a>
              </div>
            </Reveal>
          )}
        </Container>
      </section>

      {/* ---------- Life here ---------- */}
      <section className={`${styles.section} ${styles.detailsSection}`} aria-labelledby="life-title">
        <Container>
          <div className={styles.life}>
            <Reveal className={styles.lifeMedia}>
              <Image src="/assets/careers/culture.jpg" alt="Two colleagues celebrating a win at the office" fill sizes="(min-width: 1024px) 480px, 100vw" className={styles.lifeImg} />
            </Reveal>
            <div>
              <Reveal>
                <p className={styles.tag}>
                  <i aria-hidden="true" /> 02 / LIFE AT MECATRONIX
                </p>
                <h2 id="life-title" className={styles.h2}>
                  Small team. <span className="text-shimmer">Real impact.</span>
                </h2>
              </Reveal>
              <ul className={styles.perks}>
                {perks.map((perk, i) => (
                  <Reveal as="li" key={perk.title} style={stagger(i)} className={styles.perk}>
                    <span className={styles.perkIcon}>
                      <Check size={15} strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    <span>
                      <b>{perk.title}</b>
                      <span>{perk.text}</span>
                    </span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Hiring process ---------- */}
      <section className={styles.section} aria-labelledby="steps-title">
        <Container>
          <Reveal className={styles.head}>
            <div>
              <p className={styles.tag}>
                <i aria-hidden="true" /> 03 / HOW HIRING WORKS
              </p>
              <h2 id="steps-title" className={styles.h2}>
                Simple, quick <span className="text-shimmer">and human.</span>
              </h2>
            </div>
          </Reveal>
          <ol className={styles.steps}>
            {hiringSteps.map((step, i) => (
              <Reveal as="li" key={step.title} style={stagger(i)} className={styles.step}>
                <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                <b>{step.title}</b>
                <span>{step.text}</span>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- General application ---------- */}
      <section id="apply" className={`${styles.section} ${styles.stepsSection}`} aria-labelledby="apply-title">
        <Container>
          <div className={styles.generalGrid}>
            <Reveal>
              <p className={styles.tag}>
                <i aria-hidden="true" /> 04 / {hiring ? "DON'T SEE YOUR ROLE?" : "APPLY"}
              </p>
              <h2 id="apply-title" className={styles.h2}>
                Send a <span className="text-shimmer">general application.</span>
              </h2>
              <p className={styles.lead}>
                Good at something we haven&apos;t listed? Tell us about yourself and attach your CV. We keep every application on file and
                contact you when a role fits.
              </p>
              <ul className={styles.generalPoints}>
                <li>
                  <Check size={15} aria-hidden="true" /> Freshers and interns welcome
                </li>
                <li>
                  <Check size={15} aria-hidden="true" /> We read every application
                </li>
                <li>
                  <Check size={15} aria-hidden="true" /> You get an email confirmation straight away
                </li>
              </ul>
              <a
                href={whatsappLink(contact, "Hi Mecatronix, I have a question about working with you.")}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.applySecondary} mt-6`}
              >
                <MessageCircle size={15} aria-hidden="true" /> Questions? Ask us on WhatsApp
              </a>
            </Reveal>
            <Reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
              <ApplyForm email={contact.email} whatsapp={contact.whatsapp} />
            </Reveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
