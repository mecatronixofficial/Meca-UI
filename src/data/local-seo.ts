/** Buyer-focused copy for the existing service URLs; no duplicate city pages. */
export const regionalPath = "/software-development-tamil-nadu";

export const localServices: Record<string, {
  heading: string;
  description: string;
  examples: string[];
  quoteChecklist: string;
}> = {
  "web-development": {
    heading: "Website development company in Coimbatore",
    description: "A business website should explain your offer and make the next enquiry easy. From our Coimbatore studio, Mecatronix builds company websites, product catalogues and web applications for businesses across Tamil Nadu.",
    examples: ["Product and enquiry websites for engineering and manufacturing businesses", "Course, admission and enquiry pages for educational organisations", "Service websites with clear call, WhatsApp and project enquiry options"],
    quoteChecklist: "Share your current website, the pages you need, who will update the content and any forms or integrations. We can then scope design, development, content management, hosting and ongoing support separately.",
  },
  "custom-software": {
    heading: "Custom software development in Coimbatore",
    description: "When your workflow no longer fits a spreadsheet or an off-the-shelf application, we build software around the actual process. Our Coimbatore team works with Tamil Nadu businesses on internal tools, customer portals and connected business systems.",
    examples: ["Enquiry-to-quotation workflows for engineering suppliers", "Customer, dealer and vendor portals with role-based access", "Approval, reporting and data-entry tools that connect existing systems"],
    quoteChecklist: "Describe one workflow from start to finish, the number of users and the tools you already use. Include a sample report or anonymised spreadsheet so we can identify the first useful release and integration requirements.",
  },
  "mobile-app-development": {
    heading: "Mobile app development company in Coimbatore",
    description: "We design and develop Android and iOS applications for customer services and work on the move. Businesses in Coimbatore and across Tamil Nadu can work directly with our team on app screens, backend integrations, testing and release planning.",
    examples: ["Ordering, booking and account apps for customers", "Field-service apps for job updates, photos and task completion", "Mobile access to inventory, approvals and existing business software"],
    quoteChecklist: "Tell us who will use the app, whether you need Android, iOS or both, and the three most important tasks. Mention payments, notifications, offline access and any existing backend so these are included in the scope.",
  },
  "ecommerce-development": {
    heading: "Ecommerce website development in Coimbatore",
    description: "Selling online connects your catalogue, checkout and fulfilment operations. Mecatronix builds ecommerce websites for retailers, textile brands and manufacturers in Coimbatore and Tamil Nadu, with the product and order workflows your team needs.",
    examples: ["Retail stores with product variants, stock and secure checkout", "Textile catalogues with size, colour and collection management", "B2B product catalogues with account-specific quotation workflows"],
    quoteChecklist: "Share your product count, variants, shipping regions and payment requirements. Let us know whether you need stock synchronisation, customer accounts, invoicing or a migration from an existing store.",
  },
  "erp-development": {
    heading: "ERP software development in Coimbatore",
    description: "Manufacturing, textile and trading teams need a consistent view of orders, stock and production. We develop custom ERP and business management software from Coimbatore, starting with the modules that solve your most costly operational gaps.",
    examples: ["Manufacturing order, material and production tracking", "Inventory, purchasing and dispatch workflows for trading businesses", "Connected billing, sales and operational reporting"],
    quoteChecklist: "Bring a process map, your current stock and production reports, and a list of systems to connect. We scope modules, user permissions, data migration, training and a phased rollout before development starts.",
  },
  "ai-automation": {
    heading: "AI integration and business automation in Coimbatore",
    description: "We help businesses in Coimbatore and Tamil Nadu reduce repetitive work through software integrations, scheduled workflows and carefully scoped AI features. The starting point is a measurable business task, with human review where it is needed.",
    examples: ["Enquiry routing and routine follow-up workflows", "Invoice and document extraction with review before approval", "Internal knowledge assistants and scheduled management reports"],
    quoteChecklist: "Show us the repeated task, how often it happens and the systems involved. Explain what a correct result looks like, who reviews exceptions and which data the automation may access.",
  },
};

export const localFaqs = [
  { q: "Where is Mecatronix based?", a: "Mecatronix is a software development studio in Coimbatore, Tamil Nadu. Our contact page has our current studio address, phone number, business hours and Google Maps directions. Contact the team to arrange a project discussion." },
  { q: "Do you work with businesses across Tamil Nadu?", a: "Yes. Our team is based in Coimbatore and works with businesses across Tamil Nadu through calls, shared project documents and scheduled demonstrations. The project scope sets out the communication, delivery and support arrangements." },
  { q: "How much does a website or custom software project cost?", a: "The cost depends on the pages or modules, design requirements, integrations, data migration and support involved. Share your requirements through the enquiry form and we will discuss a suitable scope and proposal. Hosting and ongoing support should be agreed alongside the development cost." },
  { q: "Can you improve or connect our existing website and software?", a: "We can review an existing website, application or workflow and discuss redesign, integrations or a phased replacement. Share the current system, the problem you need to solve and any access or ownership constraints before an approach is agreed." },
];

/** FAQs for the Tamil Nadu page only; the home page keeps localFaqs, so the two never repeat each other. */
export const regionalFaqs = [
  { q: "Which cities in Tamil Nadu do you work with?", a: "We work with businesses anywhere in Tamil Nadu, including Chennai, Tiruppur, Erode, Salem, Madurai, Karur and Tiruchirappalli. Our team is in Coimbatore; project discussions outside Coimbatore are held remotely, and any on-site visits are agreed in the project scope." },
  { q: "How does a project work if our business is not in Coimbatore?", a: "Much like a local project. We agree the scope and milestones on a call, share requirements in a common document, and show progress in scheduled demonstrations on a private preview link, so you can review and comment on the real software as it is built." },
  { q: "Do you work with small and growing businesses?", a: "Yes. Many projects start with a focused first release — a website, one workflow or one ERP module — that fits the budget of a growing business, with further features planned for later phases." },
  { q: "What support do you provide after launch?", a: "Hosting, maintenance, fixes and future improvements are agreed alongside the development scope, so you know before the build starts who looks after the system and how changes are requested." },
];
