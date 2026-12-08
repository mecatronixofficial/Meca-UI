import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Mail, MessageCircle, Phone, AudioLines, Workflow, Rocket, Check, Clock } from "lucide-react";
import { pageMetadata } from "../../lib/seo";
import { whatsappLink } from "../../lib/site-contact";
import { getSiteContact } from "../../lib/site-contact.server";
import { Container } from "../../components/ui/Container";
import { Breadcrumbs } from "../../components/ui/Breadcrumbs";
import { SocialIcon } from "../../components/ui/SocialIcon";
import { ContactForm } from "../../components/contact/ContactForm";
import { CopyEmail } from "../../components/contact/CopyEmail";
import { StudioDirections } from "../../components/contact/StudioDirections";
import styles from "./contact.module.css";
import { Reveal } from "../../components/animations/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Get a Software Quote in Coimbatore",
  description: "Talk to Mecatronix about your website, app, ERP or custom software project. Send an enquiry, call or WhatsApp our team in Coimbatore, Tamil Nadu.",
  path: "/contact",
  keywords: ["contact software company Coimbatore", "software project enquiry", "hire software developers Coimbatore"],
  socialTitle: "Great things start with a conversation.",
});

const steps = [
  { label: "DISCOVER", when: "Within 1–2 business days", outcome: "A shared understanding", icon: AudioLines, title: "We start by listening.", text: "We read your enquiry and get in touch by email or phone to understand what you need." },
  { label: "CONNECT THE DOTS", when: "A short call", outcome: "Ideas with direction", icon: Workflow, title: "We explore the possibilities.", text: "Together, we talk through your goals, your users, and what a successful project looks like." },
  { label: "MOVE FORWARD", when: "Your proposal", outcome: "Your project roadmap", icon: Rocket, title: "You get a clear way forward.", text: "We put together a proposal with a focused scope, an approach, and the next steps." },
];

export default async function ContactPage() {
  // Emails, phones, addresses, hours and social links are managed in the admin panel (Contact details)
  const contact = await getSiteContact();
  return (
    <div className={styles.page}>
      <Container>
        <Breadcrumbs crumbs={[{ path: "/contact", label: "Contact" }]} />
        <div className={styles.workspace}>
          <aside className={styles.contactColumn} aria-label="Contact our studio">
            <div className={styles.contactCard}>
              <div className={styles.cardGlow} aria-hidden />
              <div className={styles.cardTop}>
                <span className={styles.studioLabel}><span aria-hidden /> THE MECATRONIX STUDIO</span>
                <span className={styles.edition}>LET’S CONNECT / 01</span>
              </div>
              <div className={styles.cardContent}>
                <p className={styles.cardEyebrow}>A small hello. A big possibility.</p>
                <h2>Good things<br />start <span>here.</span></h2>
                <p className={styles.cardIntro}>Bring your ideas, your questions, your “what ifs”. We’ll bring the curiosity and the code.</p>
                <div className={styles.channels}>
                  <div className={styles.emailChannel}>
                    <a className={styles.channel} href={`mailto:${contact.email}`}>
                      <span className={styles.channelIcon}><Mail aria-hidden size={18} /></span>
                      <span className={styles.channelText}><small>Write to us</small><b>{contact.email}</b></span>
                      <ArrowUpRight aria-hidden size={18} className={styles.channelArrow} />
                    </a>
                    <CopyEmail email={contact.email} />
                  </div>
                  <a className={styles.channel} href={`tel:${contact.phone}`}>
                    <span className={styles.channelIcon}><Phone aria-hidden size={18} /></span>
                    <span className={styles.channelText}><small>Give us a call</small><b>{contact.phoneDisplay}</b></span>
                    <ArrowUpRight aria-hidden size={18} className={styles.channelArrow} />
                  </a>
                  <a className={styles.channel} href={whatsappLink(contact)} target="_blank" rel="noopener noreferrer">
                    <span className={styles.channelIcon}><MessageCircle aria-hidden size={18} /></span>
                    <span className={styles.channelText}><small>Prefer a quick chat?</small><b>Find us on WhatsApp</b></span>
                    <ArrowUpRight aria-hidden size={18} className={styles.channelArrow} />
                  </a>
                </div>
                <p className={styles.replyNote}><span className={styles.pulse} aria-hidden /> We usually reply within 1–2 business days</p>
              </div>
              <div className={styles.cardFooter}><span>BASED IN {contact.address.city.toUpperCase()}</span><span>BUILDING EVERYWHERE ↗</span></div>
            </div>
            {contact.socialLinks.length > 0 && <div className={styles.socialBar}><span>Elsewhere on the internet</span><div>{contact.socialLinks.map((social) => <a key={social.key} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`Mecatronix on ${social.label}`}><SocialIcon name={social.key} className="size-4" /></a>)}</div></div>}
          </aside>

          <section className={styles.enquiry} aria-labelledby="contact-title">
            <div className={styles.formHeader}>
              <p className={styles.chapterChip}><span aria-hidden /> YOUR NEXT CHAPTER</p>
              <h1 id="contact-title">
                Let’s make{" "}
                <span className={styles.highlight}>
                  something
                  <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none"><path d="M4 14 C 70 4, 150 2, 296 9" /></svg>
                </span>
                <br />that matters<span className={styles.period}>.</span>
              </h1>
              <p className={styles.headerLead}>A new website, a smarter system, or an idea waiting to happen. Tell us a little about it.</p>
              <ol className={styles.progress} aria-label="How your enquiry moves forward">
                <li className={styles.progressActive}><span>1</span>Your details</li>
                <li><span>2</span>We reply</li>
                <li><span>3</span>Your plan</li>
              </ol>
            </div>
            <div className={styles.formPanel}><ContactForm email={contact.email} whatsapp={contact.whatsapp} /></div>
            <div className={styles.formFootnote}><Check aria-hidden size={15} /><span>Straight to our team. The start of a real conversation.</span></div>
          </section>
        </div>

        {/* After you hit send: the three steps as a connected timeline on a dark panel */}
        <section className={styles.afterword} aria-labelledby="next-title">
          <div className={styles.afterwordGlow} aria-hidden />
          <Reveal className={styles.afterwordIntro}>
            <div>
              <p className={styles.afterwordEyebrow}><span aria-hidden /> AFTER YOU HIT SEND</p>
              <h2 id="next-title">Your vision.<br /><span>A clear path forward.</span></h2>
            </div>
            <div className={styles.afterwordAside}>
              <p>You bring the ambition. We connect the dots between your idea and the technology that brings it to life.</p>
              <span className={styles.replyPill}><Clock aria-hidden size={14} /> Reply within 1–2 business days</span>
            </div>
          </Reveal>
          <ol className={styles.timeline}>
            {steps.map((step, i) => (
              <Reveal as="li" key={step.title} className={styles.timelineStep} style={{ "--reveal-delay": `${i * 110}ms` } as CSSProperties}>
                <div className={styles.node}>
                  <span className={styles.nodeIcon}><step.icon aria-hidden size={22} strokeWidth={1.6} /></span>
                  <span className={styles.nodeNum}>0{i + 1}</span>
                </div>
                <div className={styles.stepBody}>
                  <p className={styles.stepMeta}><span>{step.label}</span><span>{step.when}</span></p>
                  <h3>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                  <p className={styles.stepOutcome}><Check aria-hidden size={14} /> {step.outcome}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <div className={styles.afterwordFoot}>
            <p>Human conversations. Thoughtful technology. Meaningful next steps.</p>
            <a href="#contact-title">Start with the form <ArrowUpRight aria-hidden size={16} /></a>
          </div>
        </section>

        <StudioDirections contact={contact} />
      </Container>
    </div>
  );
}
