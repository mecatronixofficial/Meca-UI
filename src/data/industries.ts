export type IndustryIcon =
  | "textiles"
  | "manufacturing"
  | "retail"
  | "ecommerce"
  | "education"
  | "logistics"
  | "services"
  | "startups";

export interface Industry {
  slug: string;
  name: string;
  icon: IndustryIcon;
  /** One-line use case */
  useCase: string;
  intro: string;
  workflows: string[];
  solutions: string[];
  /** Service slugs */
  services: string[];
}

export const industries: Industry[] = [
  {
    slug: "textiles",
    name: "Textile Manufacturing & Export",
    icon: "textiles",
    useCase: "Yarn-to-dispatch tracking, buyer-facing catalogues, export enquiries and order management.",
    intro:
      "Textile businesses run on detail — counts, GSM, colours, lots and deadlines. We build websites that present your range to domestic and international buyers, and systems that keep production and orders in step.",
    workflows: ["Yarn and fabric stock by lot", "Production stages and job work", "Sampling and buyer approvals", "Export documentation and dispatch"],
    solutions: ["Export and B2B catalogue websites", "Textile ERP and production tracking", "Wholesale ordering portals", "Inventory and lot management"],
    services: ["web-development", "erp-development", "ecommerce-development"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing & Engineering",
    icon: "manufacturing",
    useCase: "Production tracking, inventory control, operational dashboards and reporting systems.",
    intro:
      "For manufacturers and engineering firms, visibility is everything. We connect purchase, stores, production and dispatch so owners can see the real state of the factory without chasing updates.",
    workflows: ["Job cards and work orders", "Raw material and finished goods stock", "Quality checks and rework", "Dispatch planning and invoicing"],
    solutions: ["Production and job tracking systems", "Inventory and stores management", "Operational dashboards", "Product and machinery websites"],
    services: ["erp-development", "custom-software", "web-development"],
  },
  {
    slug: "retail",
    name: "Retail",
    icon: "retail",
    useCase: "Billing, product management, stock across outlets and customer order platforms.",
    intro:
      "Retailers need speed at the counter and accuracy in the back office. We build billing, stock and customer systems that keep multiple outlets and channels consistent.",
    workflows: ["Point-of-sale billing", "Stock across outlets", "Supplier purchases", "Customer loyalty and repeat orders"],
    solutions: ["Billing and inventory systems", "Multi-outlet stock management", "Customer ordering apps", "Reporting dashboards"],
    services: ["custom-software", "mobile-app-development", "erp-development"],
  },
  {
    slug: "ecommerce",
    name: "E-commerce & D2C Brands",
    icon: "ecommerce",
    useCase: "Online stores, secure checkout, catalogue management and fulfilment workflows.",
    intro:
      "Selling direct means owning the whole experience. We build storefronts that convert and back-office workflows that make order volume manageable.",
    workflows: ["Catalogue and variants", "Checkout and payments", "Order fulfilment and returns", "Customer communication"],
    solutions: ["Custom and headless storefronts", "B2B and wholesale ordering", "Order and shipping integrations", "Product SEO and feeds"],
    services: ["ecommerce-development", "web-development", "ai-automation"],
  },
  {
    slug: "education",
    name: "Education",
    icon: "education",
    useCase: "School websites, admissions workflows and management systems.",
    intro:
      "Schools and training institutes need to communicate clearly with parents and students while keeping administration simple. We build websites and management systems designed for non-technical staff.",
    workflows: ["Admissions enquiries", "Student and class records", "Fees and receipts", "Parent communication"],
    solutions: ["School and institute websites", "Admissions and enquiry management", "School management systems", "Parent and student apps"],
    services: ["web-development", "custom-software", "mobile-app-development"],
  },
  {
    slug: "logistics",
    name: "Logistics & Distribution",
    icon: "logistics",
    useCase: "Order tracking, delivery management, warehouse stock and dealer portals.",
    intro:
      "Distribution businesses live between orders and deliveries. We build systems that track goods from warehouse to customer and keep dealers and drivers informed.",
    workflows: ["Dealer and distributor orders", "Warehouse stock movement", "Delivery scheduling", "Proof of delivery and collections"],
    solutions: ["Dealer ordering portals", "Delivery and driver apps", "Warehouse management", "Route and status dashboards"],
    services: ["custom-software", "mobile-app-development", "erp-development"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    icon: "services",
    useCase: "Client portals, appointment and case management, and practice websites.",
    intro:
      "Consultancies, clinics, firms and agencies sell expertise. We build websites that communicate credibility and tools that keep client work organised.",
    workflows: ["Lead and enquiry handling", "Appointments and scheduling", "Client documents and status", "Billing and follow-up"],
    solutions: ["Practice and firm websites", "Client portals", "Case and project management tools", "Automated follow-ups and reporting"],
    services: ["web-development", "custom-software", "ai-automation"],
  },
  {
    slug: "startups",
    name: "Startups & Growing Businesses",
    icon: "startups",
    useCase: "MVPs, product platforms and the systems that support early growth.",
    intro:
      "Early-stage teams need to learn quickly without building something they'll have to throw away. We help scope a focused first version and build it on foundations that can scale.",
    workflows: ["Validating a product idea", "Launching an MVP", "Onboarding first customers", "Scaling operations"],
    solutions: ["MVP web and mobile apps", "SaaS platforms", "Admin and operations tooling", "Analytics and product instrumentation"],
    services: ["custom-software", "mobile-app-development", "web-development"],
  },
];

/** Homepage groups (six tiles) linking into /industries */
export const industryHighlights = [
  { title: "Manufacturing & Textiles", anchor: "textiles", icon: "manufacturing", text: "Production tracking, inventory control, operational dashboards and reporting systems." },
  { title: "Retail & E-commerce", anchor: "retail", icon: "retail", text: "Billing, product management, e-commerce and customer order platforms." },
  { title: "Education", anchor: "education", icon: "education", text: "School websites, admissions workflows and management systems." },
  { title: "Logistics & Distribution", anchor: "logistics", icon: "logistics", text: "Dealer ordering, delivery tracking and warehouse stock visibility." },
  { title: "Professional Services", anchor: "professional-services", icon: "services", text: "Credible practice websites, client portals and automated follow-ups." },
  { title: "Startups & Growing Businesses", anchor: "startups", icon: "startups", text: "Focused MVPs and platforms built on foundations that can scale." },
] as const satisfies readonly { title: string; anchor: string; icon: IndustryIcon; text: string }[];

export interface IndustryDetail {
  /** Search title (the site adds " | Mecatronix") and meta description */
  seo: { title: string; description: string; keywords: string[] };
  /** H1: plain part, then the highlighted part */
  heading: [string, string];
  /** Problems this industry brings to us, and what software changes */
  challenges: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

/**
 * Per-industry page content (/industries/[slug]). Written for the searches businesses in
 * Coimbatore and Tamil Nadu make; keep claims to what we actually build and do.
 */
export const industryDetails: Record<string, IndustryDetail> = {
  textiles: {
    seo: {
      title: "Textile ERP Software & Websites in Coimbatore",
      description:
        "Textile ERP, export catalogue websites and order management for spinning mills, weavers and garment exporters in Coimbatore, Tiruppur and Tamil Nadu.",
      keywords: ["textile ERP software Coimbatore", "textile mill software Tamil Nadu", "textile website development Coimbatore", "garment export website Tiruppur"],
    },
    heading: ["Software for textile mills", "and exporters."],
    challenges: [
      { title: "Stock you can't trust", text: "Yarn and fabric tracked across registers and spreadsheets, so lot balances, counts and GSM never quite agree with what is on the floor." },
      { title: "Orders hidden in WhatsApp", text: "Buyer requirements, sampling feedback and approvals spread across chats and email, which makes delays hard to see until a shipment slips." },
      { title: "A catalogue buyers can't browse", text: "International and domestic buyers ask for your range, and you send PDFs. A searchable online catalogue answers them before they ask." },
    ],
    faqs: [
      { q: "Can you build ERP software for a textile mill or garment unit?", a: "Yes. We build textile ERP around your actual process: yarn and fabric stock by lot, production stages and job work, sampling, dispatch and billing. Most mills start with the module that hurts most, usually stock or orders, and add the rest once it is in daily use." },
      { q: "Do you work with textile businesses outside Coimbatore?", a: "Yes. We are based in Coimbatore and work with textile businesses across Tamil Nadu, including Tiruppur, Erode and Karur, through calls, shared documents and scheduled demos, with on-site visits where the project needs them." },
      { q: "Can our export website show our full product range to buyers?", a: "Yes. We build catalogue websites with filters for fabric, construction, size and finish, enquiry forms per product and pages that load quickly for buyers abroad, so you can share one link instead of a PDF." },
      { q: "Can the software work with our existing Tally or accounting setup?", a: "Usually, yes. We discuss how billing and accounts work today, then plan an export, import or integration so production data and accounts stay consistent instead of being entered twice." },
    ],
  },
  manufacturing: {
    seo: {
      title: "Manufacturing ERP Software in Coimbatore",
      description:
        "Production tracking, job cards, inventory and dispatch software for manufacturers in Coimbatore — pumps, motors, foundries, machining and more.",
      keywords: ["manufacturing ERP Coimbatore", "production management software Tamil Nadu", "job card software", "inventory software for manufacturers Coimbatore"],
    },
    heading: ["Software for manufacturers", "and engineering firms."],
    challenges: [
      { title: "No live view of the shop floor", text: "Owners chase supervisors for updates because job status, rework and machine loading live in notebooks rather than one system." },
      { title: "Stock-outs and excess at the same time", text: "Raw material runs short while finished goods pile up, because purchase, stores and production don't share the same numbers." },
      { title: "Dispatch and invoicing done twice", text: "The same order is typed into the dispatch register, the invoice and the report, with room for mistakes every time." },
    ],
    faqs: [
      { q: "What kind of manufacturers do you build software for?", a: "Coimbatore is home to pump, motor, foundry, machining and engineering-goods manufacturers, and those are the businesses we design for: job-based production, raw material and finished-goods stock, quality checks and dispatch." },
      { q: "Should we buy an off-the-shelf ERP or build a custom one?", a: "Off-the-shelf ERP suits standard processes. If your team works around the software, or pays for modules it never uses, a custom system built around your job cards and approvals is often simpler to adopt. We'll tell you honestly which fits after a short discussion." },
      { q: "Can supervisors update production from a phone?", a: "Yes. We build mobile-friendly screens or a simple app so supervisors can update job status, record rework and mark completions on the floor, and the office sees it immediately." },
      { q: "Can we start small?", a: "Yes, and we recommend it. Starting with one module, such as job tracking or stores, gets a working system into daily use quickly; further modules connect to it later without a rebuild." },
    ],
  },
  retail: {
    seo: {
      title: "Billing & Inventory Software in Coimbatore",
      description:
        "Billing, multi-outlet stock, supplier purchases and customer ordering software for retail shops and chains in Coimbatore and across Tamil Nadu.",
      keywords: ["billing software Coimbatore", "retail inventory software Tamil Nadu", "multi store stock management software", "POS software Coimbatore"],
    },
    heading: ["Billing and stock software", "for retailers."],
    challenges: [
      { title: "Stock that differs by outlet", text: "Each branch keeps its own count, so transfers, re-orders and slow movers are only noticed at the month-end audit." },
      { title: "Slow billing at busy hours", text: "A billing screen that takes too many steps creates queues, and discounts or returns handled by hand lead to errors." },
      { title: "Customers who don't come back", text: "Without purchase history or a simple way to reach regular customers, repeat sales depend on memory." },
    ],
    faqs: [
      { q: "Can you build billing software for multiple shops?", a: "Yes. We build billing and inventory systems where every outlet works from the same product list and stock, with transfers between branches and reports for each outlet and the business as a whole." },
      { q: "Will it work with barcode scanners and receipt printers?", a: "Yes. We design billing screens for barcode scanners and thermal receipt printers, and plan around the hardware you already have where possible." },
      { q: "Can customers order online from our shop?", a: "Yes. We can add an online ordering website or app connected to the same stock, so online orders never sell products you don't have." },
      { q: "What happens if the internet goes down at the counter?", a: "We discuss this during planning. Depending on your outlets, we can design billing to keep working through short outages and sync when the connection returns." },
    ],
  },
  ecommerce: {
    seo: {
      title: "Online Stores for D2C Brands in Coimbatore",
      description:
        "Custom online stores, secure payments, catalogue management and order fulfilment for D2C brands and wholesalers in Coimbatore and Tamil Nadu.",
      keywords: ["ecommerce website development Coimbatore", "online store development Tamil Nadu", "D2C website development", "B2B ordering portal"],
    },
    heading: ["Online stores for", "D2C brands and wholesalers."],
    challenges: [
      { title: "A store that's slow on mobile", text: "Most shoppers arrive on a phone. Heavy themes and large images lose them before the product page has loaded." },
      { title: "Orders that outgrow manual handling", text: "Copying orders into courier portals and updating stock by hand works for ten orders a day, not a hundred." },
      { title: "Templates that limit the brand", text: "Your products and story deserve more than a theme everyone else uses, and fees that grow with every sale." },
    ],
    faqs: [
      { q: "Do you build on Shopify or custom?", a: "Both are possible. For many brands we build custom stores for speed, design freedom and no per-sale platform fees; where Shopify fits your team better we will say so. We decide together after understanding your catalogue and order volume." },
      { q: "Which payment gateways can you integrate?", a: "We integrate Indian payment gateways such as Razorpay and PhonePe, along with UPI, cards and cash on delivery, based on what you already use or prefer." },
      { q: "Can you connect the store to shipping and courier services?", a: "Yes. We connect orders to shipping aggregators and courier services so labels, tracking and status updates happen without re-typing each order." },
      { q: "Can wholesale buyers order on the same website?", a: "Yes. We can add a B2B area with separate pricing, minimum order quantities and credit terms alongside your retail store." },
    ],
  },
  education: {
    seo: {
      title: "School Software & Websites in Coimbatore",
      description:
        "School and institute websites, admissions enquiry management and school management systems for schools, preschools and training institutes in Coimbatore.",
      keywords: ["school website development Coimbatore", "school management software Tamil Nadu", "preschool website design", "admission management system"],
    },
    heading: ["Websites and systems", "for schools and institutes."],
    challenges: [
      { title: "Admissions enquiries that go cold", text: "Parent enquiries come by phone, walk-in and social media, and without one list, follow-ups are missed during the busiest season." },
      { title: "Fees and records on paper", text: "Fee receipts, student records and attendance in registers make reports slow and mistakes easy." },
      { title: "Parents who only hear at the PTA", text: "Circulars, events and updates scattered across WhatsApp groups don't give parents one reliable place to look." },
    ],
    faqs: [
      { q: "Do you build websites for schools and preschools?", a: "Yes. We build school and preschool websites with admissions information, facilities, galleries, events and an enquiry form, designed so office staff can update them without technical help." },
      { q: "What does a school management system include?", a: "Typically admissions, student and class records, attendance, fees and receipts, and parent communication. We start with what your office needs most and add modules over time." },
      { q: "Is it easy for non-technical staff to use?", a: "That is a design requirement for every education project. We keep screens simple, train your staff and stay available after launch for questions." },
      { q: "Is student data kept secure?", a: "Yes. Access is limited by role, so teachers, office staff and management only see what they need, and data is hosted on secure, backed-up infrastructure." },
    ],
  },
  logistics: {
    seo: {
      title: "Distribution & Delivery Software in Coimbatore",
      description:
        "Dealer ordering portals, delivery and driver apps, warehouse stock and status dashboards for distributors and logistics businesses in Coimbatore and Tamil Nadu.",
      keywords: ["distribution management software Coimbatore", "dealer ordering app", "delivery tracking software Tamil Nadu", "warehouse management software"],
    },
    heading: ["Software for distributors", "and logistics teams."],
    challenges: [
      { title: "Dealer orders by phone and WhatsApp", text: "Orders arrive in every format, are re-typed in the office, and dealers keep calling to ask where their goods are." },
      { title: "No proof of delivery", text: "Without signatures, photos or timestamps from the driver, disputes and pending collections take days to resolve." },
      { title: "Warehouse stock out of step", text: "Stock movements recorded at the end of the day mean the office promises goods that have already left." },
    ],
    faqs: [
      { q: "Can dealers place orders through an app?", a: "Yes. We build dealer ordering portals and apps with each dealer's price list, credit limit and order history, so orders arrive complete and ready to process." },
      { q: "Can drivers record deliveries and collections?", a: "Yes. A simple driver app can show the day's route, capture proof of delivery with a photo or signature and record cash or UPI collections." },
      { q: "Can you show deliveries on a live dashboard?", a: "Yes. We build dashboards showing orders, dispatches and delivery status so the office can answer dealer questions without phoning drivers." },
      { q: "Do you integrate with our existing accounting software?", a: "Where possible, yes. We plan integrations or exports so dispatches and invoices match your accounts without double entry." },
    ],
  },
  "professional-services": {
    seo: {
      title: "Websites for Clinics, Consultants & CA Firms",
      description:
        "Credible websites, client portals, appointment booking and automated follow-ups for consultants, clinics, CA firms and agencies in Coimbatore and Tamil Nadu.",
      keywords: ["website for consultants Coimbatore", "clinic website development", "CA firm website design", "client portal development"],
    },
    heading: ["Websites and tools", "for professional firms."],
    challenges: [
      { title: "A website that undersells your expertise", text: "Prospective clients compare firms online. An outdated site loses them to a competitor with less experience but a better first impression." },
      { title: "Client documents over email", text: "Collecting documents and sharing status by email and WhatsApp makes it hard to know what is pending for which client." },
      { title: "Follow-ups that depend on memory", text: "Renewals, appointments and payment reminders are missed when they live in someone's diary." },
    ],
    faqs: [
      { q: "Do you build websites for clinics, consultants and CA firms?", a: "Yes. We build fast, credible websites that explain your services, show your team and credentials, and make it easy for new clients to book or enquire, with pages that rank for local searches." },
      { q: "What is a client portal?", a: "A secure area where each client logs in to upload documents, see the status of their work and download deliverables, instead of exchanging files over email." },
      { q: "Can clients book appointments online?", a: "Yes. We can add online booking with available slots, confirmations and reminders by email or WhatsApp." },
      { q: "Can follow-ups and reminders be automated?", a: "Yes. Renewal dates, pending documents and unpaid invoices can trigger reminders automatically, so your team only steps in when a client needs a person." },
    ],
  },
  startups: {
    seo: {
      title: "MVP & Startup App Development in Coimbatore",
      description:
        "MVP development, SaaS platforms, mobile apps and admin tooling for startups in Coimbatore and Tamil Nadu — scoped to launch fast on foundations that scale.",
      keywords: ["MVP development Coimbatore", "startup app development Tamil Nadu", "SaaS development company India", "app developers for startups"],
    },
    heading: ["MVPs and products", "for startups."],
    challenges: [
      { title: "Building too much before launch", text: "Months spent on features nobody asked for delays the feedback that tells you what to build next." },
      { title: "A prototype that can't grow", text: "A quick first version built without structure often has to be rewritten just as customers start arriving." },
      { title: "No tools behind the product", text: "Founders end up running operations from the database because there is no admin panel or reporting." },
    ],
    faqs: [
      { q: "How do you scope an MVP?", a: "We start from the one problem your first customers must have solved, list the smallest set of features that proves it, and agree what waits until after launch. That keeps the first version focused and the budget predictable." },
      { q: "Can the MVP grow into the full product?", a: "Yes. We build MVPs on the same stack we use for production software — Next.js, TypeScript, NestJS and PostgreSQL — so the first version becomes the foundation rather than a throwaway." },
      { q: "Do you build both web and mobile apps?", a: "Yes. We build web apps with Next.js and mobile apps with React Native, often sharing logic between them, so you can launch on the platform your users prefer first." },
      { q: "Who owns the code?", a: "Ownership of the source code, repositories and accounts is set out clearly in the project agreement before work starts. We also document the system so another developer can understand and extend it later." },
    ],
  },
};
