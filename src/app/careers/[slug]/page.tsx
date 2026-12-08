import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Check, Clock, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { hiringSteps } from "../../../data/careers";
import { getJobOpening, getJobOpenings } from "../../../lib/content";
import { skipImageOptimization } from "../../../lib/image";
import { jobPostingJsonLd, pageMetadata } from "../../../lib/seo";
import { getSiteContact } from "../../../lib/site-contact.server";
import JsonLd from "../../../components/seo/JsonLd";
import { Container } from "../../../components/ui/Container";
import { Breadcrumbs } from "../../../components/ui/Breadcrumbs";
import { Reveal } from "../../../components/animations/Reveal";
import { ApplyForm } from "../../../components/careers/ApplyForm";
import styles from "../careers.module.css";

type Props = { params: Promise<{ slug: string }> };

// Roles added in the admin after a build render on first visit
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getJobOpenings()).map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const role = await getJobOpening((await params).slug);
  if (!role) return {};
  return pageMetadata({
    title: `${role.title} — Careers at Mecatronix`,
    description: `${role.title} (${[role.type, role.location].filter(Boolean).join(", ")}). ${role.summary}`.slice(0, 300),
    path: `/careers/${role.slug}`,
    keywords: [`${role.title} jobs Coimbatore`, `${role.title} job`, "jobs in Coimbatore", "Mecatronix careers"],
    socialTitle: `We're hiring: ${role.title}`,
  });
}

const stagger = (i: number) => ({ "--reveal-delay": `${(i % 3) * 80}ms` }) as CSSProperties;

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <Reveal className={styles.block}>
      <h2 className={styles.blockTitle}>{title}</h2>
      <ul className={styles.checkList}>
        {items.map((item) => (
          <li key={item}>
            <Check size={15} aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default async function RolePage({ params }: Props) {
  const { slug } = await params;
  const [role, roles, contact] = await Promise.all([getJobOpening(slug), getJobOpenings(), getSiteContact()]);
  if (!role) notFound();

  const others = roles.filter((r) => r.slug !== role.slug).slice(0, 3);
  const posting = jobPostingJsonLd(role, contact);
  const meta = [
    { icon: Clock, text: role.type },
    { icon: MapPin, text: role.location },
    { icon: GraduationCap, text: role.experience },
  ].filter((m) => m.text);

  return (
    <div className={styles.page}>
      <Breadcrumbs
        crumbs={[
          { path: "/careers", label: "Careers" },
          { path: `/careers/${role.slug}`, label: role.title },
        ]}
      />
      {posting && <JsonLd data={posting} />}

      {/* ---------- Role hero ---------- */}
      <section className={`${styles.hero} ${styles.roleHero}`} aria-labelledby="role-title">
        <Container>
          <Link href="/careers#open-roles" className={styles.back}>
            <ArrowLeft size={14} aria-hidden="true" /> All open roles
          </Link>
          <div className={styles.roleHeroGrid}>
            <Reveal>
              <p className={styles.tag}>
                <i aria-hidden="true" /> {role.team ? role.team.toUpperCase() : "OPEN ROLE"} · WE&apos;RE HIRING
              </p>
              <h1 id="role-title" className={styles.title}>
                {role.title}
              </h1>
              <p className={styles.metaPills}>
                {meta.map(({ icon: Icon, text }) => (
                  <span key={text}>
                    <Icon size={14} aria-hidden="true" /> {text}
                  </span>
                ))}
              </p>
              <p className={styles.lead}>{role.summary}</p>
              <a href="#apply" className={`${styles.applyPrimary} mt-6`}>
                Apply for this role
                <span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            </Reveal>
            <Reveal className={styles.roleHeroMedia} style={{ "--reveal-delay": "120ms" } as CSSProperties}>
              <Image
                src={role.image}
                alt=""
                fill
                preload
                unoptimized={skipImageOptimization(role.image)}
                sizes="(min-width: 1024px) 460px, 100vw"
                className={styles.heroImg}
              />
              <span className={`${styles.float} ${styles.floatB}`}>
                <Sparkles size={15} aria-hidden="true" /> Real client projects
              </span>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Details + apply ---------- */}
      <section className={`${styles.section} ${styles.detailsSection}`} aria-label="Role details and application">
        <Container>
          <div className={styles.roleLayout}>
            <div className={styles.roleContent}>
              <List title="What you'll do" items={role.responsibilities} />
              <List title="What we're looking for" items={role.requirements} />
              {role.niceToHave.length > 0 && (
                <Reveal className={styles.block}>
                  <h2 className={styles.blockTitle}>Nice to have</h2>
                  <p className={styles.chips}>
                    {role.niceToHave.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </p>
                </Reveal>
              )}
              <Reveal className={styles.block}>
                <h2 className={styles.blockTitle}>How hiring works</h2>
                <ol className={styles.miniSteps}>
                  {hiringSteps.map((step, i) => (
                    <li key={step.title}>
                      <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                      <span>
                        <b>{step.title}</b>
                        <span>{step.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>

            <aside id="apply" className={styles.applyPanel} aria-labelledby="apply-title">
              <div className={styles.applyHead}>
                <p className={styles.tag}>
                  <i aria-hidden="true" /> APPLY NOW
                </p>
                <h2 id="apply-title" className={styles.applyTitle}>
                  Apply for {role.title}
                </h2>
                <p className={styles.applyText}>About three minutes. We reply to every application.</p>
              </div>
              <ApplyForm role={{ id: role.id, title: role.title }} email={contact.email} whatsapp={contact.whatsapp} />
            </aside>
          </div>
        </Container>
      </section>

      {/* ---------- Other roles ---------- */}
      {others.length > 0 && (
        <section className={styles.section} aria-labelledby="others-title">
          <Container>
            <Reveal className={styles.head}>
              <div>
                <p className={styles.tag}>
                  <i aria-hidden="true" /> MORE OPEN ROLES
                </p>
                <h2 id="others-title" className={styles.h2}>
                  Not quite right? <span className="text-shimmer">Try these.</span>
                </h2>
              </div>
            </Reveal>
            <ul className={styles.roleGrid}>
              {others.map((other, i) => (
                <Reveal as="li" key={other.slug} style={stagger(i)}>
                  <Link href={`/careers/${other.slug}`} className={styles.roleCard}>
                    <span className={styles.roleBody}>
                      <span className={styles.detailTeam}>
                        <BriefcaseBusiness size={13} aria-hidden="true" /> {other.team}
                      </span>
                      <span className={`${styles.roleTitle} mt-2`}>{other.title}</span>
                      <span className={styles.meta}>
                        <span>
                          <Clock size={13} aria-hidden="true" /> {other.type}
                        </span>
                        <span>
                          <MapPin size={13} aria-hidden="true" /> {other.location}
                        </span>
                      </span>
                      <span className={styles.roleSummary}>{other.summary}</span>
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
          </Container>
        </section>
      )}
    </div>
  );
}
