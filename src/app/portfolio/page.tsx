import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Briefcase,
  ChartColumn,
  CircleCheck,
  CircleX,
  ClipboardList,
  Code,
  Compass,
  Cpu,
  Eye,
  Factory,
  Gauge,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Layers,
  LifeBuoy,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  PenTool,
  Phone,
  Quote,
  Rocket,
  Search,
  Ship,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Truck,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  about,
  approach,
  challenges,
  differences,
  expertise,
  industriesServed,
  pillars,
  processSteps,
  profileServices,
  reasons,
  technology,
  values,
} from "../../data/portfolio";
import { breadcrumbJsonLd, pageMetadata } from "../../lib/seo";
import { getSiteContact } from "../../lib/site-contact.server";
import { whatsappLink } from "../../lib/site-contact";
import { serviceIcons } from "../../components/ui/icons";
import { Container } from "../../components/ui/Container";
import { TechLogo } from "../../components/ui/TechLogo";
import { Reveal } from "../../components/animations/Reveal";
import JsonLd from "../../components/seo/JsonLd";
import styles from "./profile.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio — Software Company in Coimbatore",
  description:
    "The Mecatronix portfolio: our story, vision and mission, the business challenges we solve, our expertise, industries, development process and technology.",
  path: "/portfolio",
  keywords: [
    "Mecatronix portfolio",
    "Mecatronix company profile",
    "software development company in Coimbatore",
    "custom software development",
    "ERP and CRM software development",
    "website development company Coimbatore",
  ],
  socialTitle: "Engineering Software. Empowering Businesses.",
  socialDescription: "Who we are, what we solve and how we build: the Mecatronix portfolio.",
});

const pillarIcons: Record<string, LucideIcon> = { story: Lightbulb, vision: Eye, mission: Target };
const differenceIcons: LucideIcon[] = [Compass, Users, Layers, MessagesSquare, HeartHandshake];
const valueIcons: LucideIcon[] = [Gauge, ChartColumn, Handshake, Workflow, TrendingUp];
const industryIcons: LucideIcon[] = [Factory, ShoppingBag, GraduationCap, Ship, Truck, Briefcase];
const reasonIcons: LucideIcon[] = [Compass, Boxes, Cpu, MessagesSquare, PenTool, HeartHandshake];
const stepIcons: LucideIcon[] = [Search, ClipboardList, PenTool, Code, Rocket, LifeBuoy];

const two = (i: number) => String(i + 1).padStart(2, "0");
const delay = (i: number) => ({ "--reveal-delay": `${(i % 3) * 90}ms` }) as CSSProperties;

export default async function CompanyProfilePage() {
  const contact = await getSiteContact();

  return (
    <div className={styles.page}>
      <JsonLd data={breadcrumbJsonLd([{ path: "/portfolio", label: "Portfolio" }])} />

      {/* ---------- Cover ---------- */}
      <section className={styles.hero} aria-labelledby="profile-title">
        <span aria-hidden className={styles.heroBand} />
        <span aria-hidden className={styles.heroBandThin} />
        <Container className={styles.heroInner}>

          <div className={styles.heroGrid}>
            <div>
              <p className={styles.heroKicker}>
                <span aria-hidden /> Portfolio <b>|</b> 2026
              </p>
              <h1 id="profile-title" className={styles.heroTitle}>
                Engineering Software.
                <span>Empowering Businesses.</span>
              </h1>
              <p className={styles.heroLead}>
                Turning bold ideas into powerful digital experiences. We design, develop, and deliver innovative digital
                solutions that help businesses simplify operations, accelerate growth, and build a stronger digital future.
              </p>

              <ul className={styles.heroServices} aria-label="What we build">
                {profileServices.map((s) => (
                  <li key={s.label}>
                    <Link href={s.href} className={styles.serviceChip}>
                      <Sparkles aria-hidden className={styles.chipStar} />
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className={styles.heroActions}>
                <Link href="/contact" className={styles.btnPrimary}>
                  Start your project <ArrowRight aria-hidden />
                </Link>
                <a href="#about-mecatronix" className={styles.btnGhost}>
                  Read our profile <ArrowUpRight aria-hidden />
                </a>
              </div>
            </div>

            <div className={styles.heroVisual}>
              <div className={styles.photoFrame}>
                <Image
                  src="/assets/why/team.jpg"
                  alt="The Mecatronix team planning a software project"
                  fill
                  preload
                  sizes="(min-width: 1024px) 520px, 90vw"
                  className={styles.photo}
                />
              </div>
              <div className={styles.heroBadge}>
                <Image src="/assets/logos/mecatronix-logo.png" alt="" width={292} height={352} className={styles.heroBadgeLogo} />
                <span>
                  <b>
                    MECA<em>TRONIX</em>
                  </b>
                  Software Development
                </span>
              </div>
              <p className={styles.heroPin}>
                <MapPin aria-hidden /> {contact.address.city.toUpperCase()} — {contact.address.pincode}
              </p>
            </div>
          </div>

          <ul className={styles.contactStrip}>
            <li>
              <a href={`tel:${contact.phone}`}>
                <Phone aria-hidden /> {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>
                <Mail aria-hidden /> {contact.email}
              </a>
            </li>
            <li>
              <span>
                <MapPin aria-hidden /> {contact.address.city}, {contact.address.state}
              </span>
            </li>
          </ul>
        </Container>
      </section>

      {/* ---------- About ---------- */}
      <section id="about-mecatronix" className={styles.section} aria-labelledby="about-title">
        <Container>
          <div className={styles.aboutGrid}>
            <Reveal>
              <p className={styles.eyebrow}>About Mecatronix</p>
              <p className={styles.kicker}>{about.kicker}</p>
              <h2 id="about-title" className={styles.h2}>
                Your Vision. <span>Our Engineering.</span>
              </h2>
              <p className={styles.aboutSub}>{about.subtitle}</p>
            </Reveal>
            <Reveal className={styles.aboutCopy} style={delay(1)}>
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
              <blockquote className={styles.statement}>
                <Quote aria-hidden />
                {about.closing}
              </blockquote>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Story, vision, mission ---------- */}
      <section className={`${styles.section} ${styles.dark} ${styles.deferred}`} aria-labelledby="purpose-title">
        <Container>
          <Reveal className={styles.sectionHead}>
            <p className={styles.eyebrow}>Who we are</p>
            <h2 id="purpose-title" className={styles.h2}>
              Story. Vision. <span>Mission.</span>
            </h2>
          </Reveal>
          <div className={styles.pillars}>
            {pillars.map((p, i) => {
              const Icon = pillarIcons[p.id];
              return (
                <Reveal as="article" key={p.id} className={styles.pillar} style={delay(i)}>
                  <span aria-hidden className={styles.pillarNumber}>
                    {two(i)}
                  </span>
                  <span className={styles.pillarIcon}>
                    <Icon aria-hidden />
                  </span>
                  <p className={styles.pillarLabel}>{p.label}</p>
                  <h3 className={styles.pillarTitle}>{p.title}</h3>
                  {p.text.map((t) => (
                    <p key={t.slice(0, 24)} className={styles.pillarText}>
                      {t}
                    </p>
                  ))}
                  {"quote" in p && <p className={styles.pillarQuote}>{p.quote}</p>}
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ---------- What makes us different + promise ---------- */}
      <section className={`${styles.section} ${styles.deferred}`} aria-labelledby="different-title">
        <Container>
          <div className={styles.differentGrid}>
            <Reveal className={styles.sticky}>
              <p className={styles.eyebrow}>What makes us different</p>
              <h2 id="different-title" className={styles.h2}>
                Business-first. <span>Built around you.</span>
              </h2>
              <p className={styles.muted}>
                Five commitments that shape every website, application and business system we deliver.
              </p>
            </Reveal>
            <ol className={styles.diffList}>
              {differences.map((d, i) => {
                const Icon = differenceIcons[i];
                return (
                  <Reveal as="li" key={d.title} className={styles.diffItem} style={delay(i)}>
                    <span className={styles.diffIndex}>{two(i)}</span>
                    <span className={styles.diffIcon}>
                      <Icon aria-hidden />
                    </span>
                    <span>
                      <span className={styles.diffTitle}>{d.title}</span>
                      <span className={styles.diffText}>{d.text}</span>
                    </span>
                    <ArrowUpRight aria-hidden className={styles.diffArrow} />
                  </Reveal>
                );
              })}
            </ol>
          </div>

          <Reveal className={styles.promise}>
            <p className={styles.promiseLabel}>Our Promise</p>
            <p className={styles.promiseTitle}>Your business deserves more than just software.</p>
            <p className={styles.promiseText}>
              It deserves technology that simplifies your work, strengthens your digital presence, and creates new opportunities
              for growth.
            </p>
            <p className={styles.promiseSign}>MECATRONIX — Engineering Software. Empowering Businesses.</p>
          </Reveal>
        </Container>
      </section>

      {/* ---------- What we solve ---------- */}
      <section className={`${styles.section} ${styles.paper} ${styles.deferred}`} aria-labelledby="solve-title">
        <Container>
          <Reveal className={styles.sectionHead}>
            <p className={styles.eyebrow}>What we solve</p>
            <h2 id="solve-title" className={styles.h2}>
              Every challenge is an <span>opportunity for innovation.</span>
            </h2>
            <p className={styles.muted}>
              Business challenges. Intelligent solutions. Real value. Here is how we turn six common problems into growth.
            </p>
          </Reveal>
          <ul className={styles.solveGrid}>
            {challenges.map((c, i) => (
              <Reveal as="li" key={c.challenge} className={styles.flip} style={delay(i)}>
                <div className={styles.flipInner}>
                  <div className={styles.flipFront}>
                    <span className={styles.flipIndex}>{two(i)}</span>
                    <CircleX aria-hidden className={styles.flipIcon} />
                    <p className={styles.flipLabel}>The challenge</p>
                    <h3 className={styles.flipTitle}>{c.challenge}</h3>
                    <span aria-hidden className={styles.flipHint}>
                      See the solution <ArrowRight />
                    </span>
                  </div>
                  <div className={styles.flipBack}>
                    <CircleCheck aria-hidden className={styles.flipIcon} />
                    <p className={styles.flipLabel}>Our solution</p>
                    <p className={styles.flipTitle}>{c.solution}</p>
                    <p className={styles.flipText}>{c.text}</p>
                    <Link href={c.href} className={styles.flipLink}>
                      Explore {c.solution.split(" ").slice(-2).join(" ")} <ArrowUpRight aria-hidden />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- Approach + value ---------- */}
      <section className={`${styles.section} ${styles.deferred}`} aria-labelledby="approach-title">
        <Container>
          <Reveal className={styles.sectionHead}>
            <p className={styles.eyebrow}>Our approach</p>
            <h2 id="approach-title" className={styles.h2}>
              Understand. Strategize. <span>Engineer. Transform.</span>
            </h2>
            <p className={styles.muted}>
              We analyze your business challenges, design practical solutions, and deliver technology aligned with your goals.
            </p>
          </Reveal>
          <ol className={styles.approach}>
            {approach.map((a, i) => (
              <li key={a} className={styles.approachStep}>
                <span className={styles.approachNo}>{two(i)}</span>
                {a}
              </li>
            ))}
          </ol>

          <h3 className={styles.h3}>The value we deliver</h3>
          <ul className={styles.values}>
            {values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <Reveal as="li" key={v.title} className={`${styles.value} spotlight`} style={delay(i)}>
                  <Icon aria-hidden className={styles.valueIcon} />
                  <span className={styles.valueTitle}>{v.title}</span>
                  <span className={styles.valueText}>{v.text}</span>
                </Reveal>
              );
            })}
          </ul>
          <p className={styles.tagline}>
            Your Challenges. Our Expertise. <span>Your Growth.</span>
          </p>
        </Container>
      </section>

      {/* ---------- Expertise ---------- */}
      <section className={`${styles.section} ${styles.dark} ${styles.deferred}`} aria-labelledby="expertise-title">
        <Container>
          <Reveal className={styles.sectionHead}>
            <p className={styles.eyebrow}>Our expertise</p>
            <h2 id="expertise-title" className={styles.h2}>
              Innovative technology. <span>Powerful business solutions.</span>
            </h2>
            <p className={styles.mutedLight}>
              We combine modern technology, creative thinking, and software engineering to deliver reliable, scalable solutions
              tailored to your business needs.
            </p>
          </Reveal>
          <ul className={styles.expertGrid}>
            {expertise.map((e, i) => {
              const Icon = serviceIcons[e.slug] ?? Zap;
              return (
                <Reveal as="li" key={e.slug} style={delay(i)}>
                  <Link href={`/services/${e.slug}`} className={styles.expert}>
                    <span className={styles.expertMedia}>
                      <Image src={e.image} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className={styles.expertImg} />
                      <span className={styles.expertIndex}>{two(i)}</span>
                    </span>
                    <span className={styles.expertBody}>
                      <span className={styles.expertIcon}>
                        <Icon aria-hidden />
                      </span>
                      <span className={styles.expertTitle}>{e.title}</span>
                      <span className={styles.expertText}>{e.text}</span>
                      <span className={styles.expertMore}>
                        Explore service <ArrowRight aria-hidden />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ---------- Industries ---------- */}
      <section className={`${styles.section} ${styles.deferred}`} aria-labelledby="industries-title">
        <Container>
          <Reveal className={styles.sectionHead}>
            <p className={styles.eyebrow}>Industries we serve</p>
            <h2 id="industries-title" className={styles.h2}>
              Every industry is unique. <span>So are our solutions.</span>
            </h2>
            <p className={styles.muted}>
              We develop purpose-built technology designed around the operational challenges and growth objectives of different
              industries.
            </p>
          </Reveal>
          <ul className={styles.industryGrid}>
            {industriesServed.map((ind, i) => {
              const Icon = industryIcons[i];
              return (
                <Reveal as="li" key={ind.title} style={delay(i)}>
                  <Link href={ind.href} className={styles.industry}>
                    <Image src={ind.image} alt="" fill sizes="(min-width: 1024px) 420px, (min-width: 640px) 50vw, 100vw" className={styles.industryImg} />
                    <span aria-hidden className={styles.industryShade} />
                    <span className={styles.industryBody}>
                      <span className={styles.industryIcon}>
                        <Icon aria-hidden />
                      </span>
                      <span className={styles.industryTitle}>{ind.title}</span>
                      <span className={styles.industryText}>{ind.text}</span>
                    </span>
                    <ArrowUpRight aria-hidden className={styles.industryArrow} />
                  </Link>
                </Reveal>
              );
            })}
          </ul>
          <p className={styles.tagline}>
            Different industries. <span>One commitment to excellence.</span>
          </p>
        </Container>
      </section>

      {/* ---------- Why choose us ---------- */}
      <section className={`${styles.section} ${styles.paper} ${styles.deferred}`} aria-labelledby="why-title">
        <Container>
          <Reveal className={styles.sectionHead}>
            <p className={styles.eyebrow}>Why choose Mecatronix</p>
            <h2 id="why-title" className={styles.h2}>
              Your trusted partner in <span>digital innovation.</span>
            </h2>
            <p className={styles.muted}>More than development. A commitment to your business.</p>
          </Reveal>
          <ul className={styles.reasons}>
            {reasons.map((r, i) => {
              const Icon = reasonIcons[i];
              return (
                <Reveal as="li" key={r.title} className={styles.reason} style={delay(i)}>
                  <span className={styles.reasonIcon}>
                    <Icon aria-hidden />
                  </span>
                  <span className={styles.reasonTitle}>{r.title}</span>
                  <span className={styles.reasonText}>{r.text}</span>
                  <span aria-hidden className={styles.reasonIndex}>
                    {two(i)}
                  </span>
                </Reveal>
              );
            })}
          </ul>
          <p className={styles.tagline}>
            We build with purpose. <span>We deliver with commitment.</span>
          </p>
        </Container>
      </section>

      {/* ---------- Process ---------- */}
      <section className={`${styles.section} ${styles.deferred}`} aria-labelledby="process-title">
        <Container>
          <Reveal className={styles.sectionHead}>
            <p className={styles.eyebrow}>Our development process</p>
            <h2 id="process-title" className={styles.h2}>
              From your vision <span>to digital reality.</span>
            </h2>
            <p className={styles.muted}>A structured approach. A seamless development journey.</p>
          </Reveal>
          <ol className={styles.process}>
            {processSteps.map((s, i) => {
              const Icon = stepIcons[i];
              return (
                <Reveal as="li" key={s.title} className={styles.step} style={delay(i)}>
                  <span className={styles.stepDot}>
                    <Icon aria-hidden />
                  </span>
                  <span className={styles.stepNo}>{two(i)}</span>
                  <span className={styles.stepTitle}>{s.title}</span>
                  <span className={styles.stepText}>{s.text}</span>
                </Reveal>
              );
            })}
          </ol>
          <p className={styles.processLink}>
            <Link href="/process">
              See our full process <ArrowRight aria-hidden />
            </Link>
          </p>
        </Container>
      </section>

      {/* ---------- Technology ---------- */}
      <section className={`${styles.section} ${styles.paper} ${styles.deferred}`} aria-labelledby="tech-title">
        <Container>
          <div className={styles.techGrid}>
            <Reveal className={styles.sticky}>
              <p className={styles.eyebrow}>Our technology</p>
              <h2 id="tech-title" className={styles.h2}>
                Modern technology. <span>Future-ready solutions.</span>
              </h2>
              <p className={styles.muted}>
                We leverage modern technologies to deliver secure, scalable, and high-performance digital solutions built for
                long-term business growth.
              </p>
              <div className={styles.commitment}>
                <ShieldCheck aria-hidden />
                <p>
                  <b>Our commitment:</b> usability, performance, maintainability, and practical business value throughout the
                  development lifecycle.
                </p>
              </div>
            </Reveal>
            <div className={styles.techGroups}>
              {technology.map((g, i) => (
                <Reveal key={g.group} className={styles.techGroup} style={delay(i)}>
                  <h3 className={styles.techGroupTitle}>{g.group}</h3>
                  <ul className={styles.techList}>
                    {g.items.map((t) => (
                      <li key={t} className={styles.techChip}>
                        <TechLogo name={t} size={22} />
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
              <p className={styles.techTagline}>Built for today. Designed for tomorrow.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- Let's build together ---------- */}
      <section className={`${styles.cta} ${styles.deferred}`} aria-labelledby="cta-title">
        <span aria-hidden className={styles.heroBand} />
        <Container className={styles.ctaInner}>
          <Reveal>
            <p className={styles.eyebrowLight}>Let&apos;s build together</p>
            <h2 id="cta-title" className={styles.ctaTitle}>
              Let&apos;s turn your ideas <span>into reality.</span>
            </h2>
            <p className={styles.ctaText}>
              Whether you&apos;re launching a new business, modernizing your operations, or developing an innovative digital
              product, Mecatronix is here to help bring your vision to life. Successful digital transformation begins with
              understanding your goals and building the right technology to achieve them.
            </p>
            <div className={styles.heroActions}>
              <Link href="/contact" className={styles.btnPrimary}>
                Request a project quote <ArrowRight aria-hidden />
              </Link>
              <a href={whatsappLink(contact)} target="_blank" rel="noopener noreferrer" className={styles.btnGhost}>
                <MessageCircle aria-hidden /> Chat on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal style={delay(1)}>
            <div className={styles.card}>
            <p className={styles.cardBrand}>
              MECA<em>TRONIX</em> SOFTWARE DEVELOPMENT
            </p>
            <p className={styles.cardTag}>Engineering Software. Empowering Businesses.</p>
            <ul className={styles.cardList}>
              <li>
                <a href={`mailto:${contact.email}`}>
                  <Mail aria-hidden />
                  <span>
                    <small>Email</small>
                    {contact.email}
                  </span>
                </a>
              </li>
              <li>
                <a href={`tel:${contact.phone}`}>
                  <Phone aria-hidden />
                  <span>
                    <small>Phone / WhatsApp</small>
                    {contact.phoneDisplay}
                  </span>
                </a>
              </li>
              <li>
                {contact.address.mapsUrl ? (
                  <a href={contact.address.mapsUrl} target="_blank" rel="noopener noreferrer">
                    <MapPin aria-hidden />
                    <span>
                      <small>Location</small>
                      {contact.address.city}, {contact.address.state}, {contact.address.country}
                    </span>
                  </a>
                ) : (
                  <span className={styles.cardStatic}>
                    <MapPin aria-hidden />
                    <span>
                      <small>Location</small>
                      {contact.address.city}, {contact.address.state}, {contact.address.country}
                    </span>
                  </span>
                )}
              </li>
            </ul>
            <p className={styles.motto}>
              Innovate <Sparkles aria-hidden /> Build <Sparkles aria-hidden /> Transform
            </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
