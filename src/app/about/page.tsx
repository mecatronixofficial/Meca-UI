import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Compass, Globe2, MapPin, Target } from "lucide-react";
import { principles } from "../../data/company";
import { getTechStack } from "../../lib/tech-stack.server";
import { TechLogo } from "../../components/ui/TechLogo";
import { services } from "../../data/services";
import { getProjects, getTeam } from "../../lib/content";
import { getSiteContact } from "../../lib/site-contact.server";
import { pageMetadata } from "../../lib/seo";
import { Container } from "../../components/ui/Container";
import { Breadcrumbs } from "../../components/ui/Breadcrumbs";
import { Button, ArrowLink } from "../../components/ui/Button";
import { principleIcons, serviceIcons } from "../../components/ui/icons";
import { ProjectCard } from "../../components/portfolio/ProjectCard";
import { AboutVisual } from "./AboutVisual";
import { Founders } from "./Founders";
import styles from "./about.module.css";
import { Reveal } from "../../components/animations/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "About Us — Software Company in Coimbatore",
  description:
    "Meet Mecatronix, a software development company in Coimbatore. We build websites, custom software, mobile apps and ERP systems around how your business works.",
  path: "/about",
  keywords: ["about Mecatronix", "software company in Coimbatore", "software development company Coimbatore", "IT company Coimbatore"],
});

/** Common business problems and the service that solves each (merged in from the old /portfolio page). */
const problems = [
  { problem: "Customers can't find you online", solution: "A modern business website", text: "A fast, mobile-friendly website that explains what you do, ranks in local search and turns visitors into enquiries.", href: "/services/web-development" },
  { problem: "Too much manual, repetitive work", solution: "Workflow automation", text: "Automated reminders, approvals, reports and data entry, so your team spends its time on work that needs a person.", href: "/services/ai-automation" },
  { problem: "Information scattered across sheets", solution: "A connected ERP system", text: "Stock, production, billing and sales in one system, so the numbers agree and decisions don't wait for a spreadsheet.", href: "/services/erp-development" },
  { problem: "Leads and follow-ups slip through", solution: "Sales and customer tracking", text: "One place to record enquiries, quotations and follow-ups, with reminders so no customer is forgotten.", href: "/services/custom-software" },
  { problem: "Sales limited to walk-in customers", solution: "An online store", text: "An e-commerce store with secure payments and simple order management, so you can sell beyond your city.", href: "/services/ecommerce-development" },
  { problem: "Software that no longer fits", solution: "Custom software, built to grow", text: "Software built around how you actually work, replacing tools your team has outgrown, without starting over again next year.", href: "/services/custom-software" },
];

const stagger = (index: number) => ({ "--reveal-delay": `${(index % 3) * 80}ms` }) as CSSProperties;

export default async function AboutPage() {
  const [projects, contact, team, techStack] = await Promise.all([getProjects(), getSiteContact(), getTeam(), getTechStack()]);
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-title">
        <Container>
          <Breadcrumbs crumbs={[{ path: "/about", label: "About us" }]} />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}><span /> THE PEOPLE BEHIND THE SOFTWARE</p>
              <h1 id="about-title">Big on ideas.<br />Serious about<br /><span>building them.</span></h1>
              <p className={styles.heroIntro}>We’re Mecatronix, a software development company in {contact.address.city}, Tamil Nadu. We build websites, custom software, mobile apps and ERP systems that turn business challenges into practical, well-made tools.</p>
              <div className={styles.heroActions}>
                <Button href="/contact" size="lg" arrow>Let’s build together</Button>
                <a href="#our-story" className={styles.storyLink}>Get to know us <ArrowDown aria-hidden size={16} /></a>
                <Link href="/work" className={styles.storyLink}>See our work <ArrowUpRight aria-hidden size={16} /></Link>
              </div>
              <div className={styles.heroLocation}><MapPin aria-hidden size={15} /><span>Rooted in {contact.address.city}. Building beyond borders.</span></div>
            </div>
            <AboutVisual />
          </div>
          <div className={styles.heroFooter}>
            <p>Good software starts with<br /><strong>understanding your business.</strong></p>
            <div><span className={styles.footerIndex}>01 /</span><span>Business-first thinking</span></div>
            <div><span className={styles.footerIndex}>02 /</span><span>Thoughtful design</span></div>
            <div><span className={styles.footerIndex}>03 /</span><span>Reliable engineering</span></div>
          </div>
        </Container>
      </section>

      <section id="our-story" aria-labelledby="story-title" className={styles.section}>
        <Container>
          <div className={styles.storyGrid}>
            <Reveal>
              <p className={styles.eyebrow}><span /> A LITTLE ABOUT US</p>
              <h2 id="story-title" className={styles.heading}>Your ambition.<br /><span>Our engineering.</span></h2>
            </Reveal>
            <Reveal className={styles.storyCopy}>
              <p>Technology should make your work simpler, your team stronger, and your next step clearer.</p>
              <p>That’s why Mecatronix Software Development exists. Based in {contact.address.city}, we design and build websites, applications, and business systems around the way your company actually works.</p>
              <p>From manufacturing and textiles to education and retail, we help businesses replace repetitive work with software that makes a practical difference. We stay involved from the first conversation through launch and ongoing support.</p>
              <div className={styles.storyTags}><span><Check aria-hidden size={14} /> Built around your workflow</span><span><Check aria-hidden size={14} /> A partner beyond launch</span></div>
            </Reveal>
          </div>
          <div className={styles.purposeGrid}>
            <Reveal as="article" className={`${styles.purposeCard} ${styles.mission} hover-card spotlight`}>
              <div className={styles.cardTop}><span className={styles.iconBox}><Target aria-hidden size={24} /></span><span className={styles.cardLabel}>01 / OUR MISSION</span></div>
              <h3>Make technology<br />work for people.</h3>
              <p>To engineer reliable, well-designed software that solves real business problems, and be a partner you can trust from first idea to long after launch.</p>
              <span className={styles.purposeFoot}>Practical solutions. Lasting partnerships.</span>
            </Reveal>
            <Reveal as="article" className={`${styles.purposeCard} ${styles.vision}`} style={stagger(1)}>
              <div className={styles.cardTop}><span className={styles.iconBox}><Compass aria-hidden size={24} /></span><span className={styles.cardLabel}>02 / OUR VISION</span></div>
              <h3>Better software.<br />More possibilities.</h3>
              <p>A future where every growing business has access to software built properly around the way it works, with the foundations to keep moving forward.</p>
              <span className={styles.purposeFoot}>Built for today. Ready for what’s next.</span>
              <div aria-hidden className={styles.visionRings} />
            </Reveal>
          </div>
        </Container>
      </section>

      <Founders members={team} />

      <section aria-labelledby="values-title" className={`${styles.section} ${styles.tinted}`}>
        <Container>
          <Reveal className={styles.sectionHeader}>
            <div><p className={styles.eyebrow}><span /> WHAT WE STAND FOR</p><h2 id="values-title" className={styles.heading}>Good principles.<br /><span>Better outcomes.</span></h2></div>
            <p>How we think shapes what we build. These six principles guide every decision, every conversation, and every line of code.</p>
          </Reveal>
          <ul className={styles.cardGrid}>
            {principles.map((principle, index) => {
              const Icon = principleIcons[principle.glyph];
              return (
                <Reveal as="li" key={principle.title} className={`${styles.valueCard} hover-card spotlight`} style={stagger(index)}>
                  <div className={styles.cardTop}><span className={styles.iconBox}><Icon aria-hidden size={23} strokeWidth={1.7} /></span><span className={styles.cardNumber}>{String(index + 1).padStart(2, "0")}</span></div>
                  <h3>{principle.title}</h3><p>{principle.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* The business problems we solve, each linked to the service that solves it */}
      <section aria-labelledby="solve-title" className={styles.section}>
        <Container>
          <Reveal className={styles.sectionHeader}>
            <div><p className={styles.eyebrow}><span /> WHAT WE SOLVE</p><h2 id="solve-title" className={styles.heading}>Real problems.<br /><span>Practical software.</span></h2></div>
            <div className={styles.headerAside}>
              <p>Most projects start with a problem, not a technology. These are the six we hear about most from businesses in {contact.address.city} and across Tamil Nadu.</p>
              <ArrowLink href="/process">How we work, step by step</ArrowLink>
            </div>
          </Reveal>
          <ul className={styles.cardGrid}>
            {problems.map((item, index) => (
              <Reveal as="li" key={item.problem} style={stagger(index)}>
                <Link href={item.href} className={`${styles.processCard} hover-card spotlight`}>
                  <div className={styles.cardTop}><span className={styles.cardLabel}>THE PROBLEM</span><span className={styles.cardNumber}>{String(index + 1).padStart(2, "0")}</span></div>
                  <h3>{item.problem}</h3>
                  <p>{item.text}</p>
                  <span className={styles.deliverable}><Check aria-hidden size={14} /> {item.solution} <ArrowRight aria-hidden size={14} className={styles.stepArrow} /></span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="services-title" className={`${styles.section} ${styles.tinted}`}>
        <Container>
          <Reveal className={styles.sectionHeader}>
            <div><p className={styles.eyebrow}><span /> OUR CAPABILITIES</p><h2 id="services-title" className={styles.heading}>Your next chapter.<br /><span>Built with us.</span></h2></div>
            <p>From your first website to the systems behind your business, we bring design and engineering together.</p>
          </Reveal>
          <ul className={styles.cardGrid}>
            {services.map((service, index) => {
              const Icon = serviceIcons[service.slug];
              return (
                <Reveal as="li" key={service.slug} style={stagger(index)}>
                  <Link href={`/services/${service.slug}`} className={`${styles.serviceCard} hover-card spotlight`}>
                    <div className={styles.cardTop}><span className={styles.iconBox}><Icon aria-hidden size={23} strokeWidth={1.7} /></span><ArrowUpRight aria-hidden className={styles.serviceArrow} size={21} /></div>
                    <h3>{service.title}</h3><p>{service.summary}</p><span className={styles.serviceLink}>Explore service <ArrowRight aria-hidden size={15} /></span>
                  </Link>
                </Reveal>
              );
            })}
          </ul>
          <Reveal className={styles.techPanel}>
            <div><p className={styles.eyebrow}>OUR TOOLKIT</p><h3>Modern tools.<br />Solid foundations.</h3><p>A focused stack chosen for performance and maintainability.</p></div>
            <dl className={styles.techGroups}>{techStack.map((group) => <div key={group.category}><dt>{group.category}</dt><dd>{group.items.map((item) => <span key={item}><TechLogo name={item} size={14} />{item}</span>)}</dd></div>)}</dl>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="work-title" className={styles.section}>
        <Container>
          <Reveal className={styles.sectionHeader}>
            <div><p className={styles.eyebrow}><span /> IDEAS INTO REALITY</p><h2 id="work-title" className={styles.heading}>A look at<br /><span>what we’ve built.</span></h2></div>
            <ArrowLink href="/work">Explore all work</ArrowLink>
          </Reveal>
          <div className={styles.cardGrid}>{projects.slice(0, 3).map((project, index) => <Reveal key={project.slug} style={stagger(index)}><ProjectCard project={project} className={styles.projectCard} /></Reveal>)}</div>
        </Container>
      </section>

      <section aria-labelledby="about-contact-title" className={styles.ctaSection}>
        <Container>
          <Reveal className={styles.cta}>
            <div className={styles.ctaCopy}><p className={styles.eyebrow}><span /> THE NEXT GREAT IDEA COULD BE YOURS</p><h2 id="about-contact-title">Let’s build something<br />that moves you forward.</h2><p>Tell us what you have in mind. We’ll help you find the right way to build it.</p><Button href="/contact" variant="light" size="lg" arrow>Start a conversation</Button></div>
            <div className={styles.ctaStamp}><Globe2 aria-hidden size={52} strokeWidth={1} /><p>From {contact.address.city},<br /><strong>to wherever you are.</strong></p><span>DESIGN. ENGINEER. DELIVER.</span></div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
