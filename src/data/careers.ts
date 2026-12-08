/**
 * /careers content. Open roles are managed in the admin panel (Careers) and loaded by
 * getJobOpenings() in src/lib/content.ts. Each role has its own page (/careers/[slug]) with
 * an apply form that saves the application in mec-api (src/app/api/careers/apply/route.ts).
 */

export interface Role {
  /** mec-api id, sent with an application */
  id: string;
  slug: string;
  title: string;
  /** e.g. "Sales & Support" */
  team: string;
  type: string;
  location: string;
  experience: string;
  /** Admin-uploaded photo, or the default team photo */
  image: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
  /** When the role was added in the admin panel (ISO date), for search engines. */
  datePosted?: string;
}

/** What working here is like (keep to things that are true today). */
export const perks = [
  { title: "Real work from week one", text: "Ship features and designs for real businesses, not practice projects." },
  { title: "Learn by building", text: "Code reviews, design critiques and direct feedback from the people you work with." },
  { title: "Modern tools", text: "Next.js, TypeScript, Figma and a stack that's current and well supported." },
  { title: "Your work is seen", text: "A focused team where good ideas reach the client quickly." },
];

export const hiringSteps = [
  { title: "Apply online", text: "Pick a role, fill in the short form and attach your CV. It takes about three minutes." },
  { title: "Quick call", text: "A short conversation about you, the role and what you're looking for." },
  { title: "Task or review", text: "A small practical task, or a walk-through of your portfolio or code." },
  { title: "Final chat & offer", text: "Meet the team, ask your questions, and we share the offer." },
];
