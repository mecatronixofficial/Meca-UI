/**
 * Portfolio page content (from the "Mecatronix Software Development — Company Profile 2026"
 * brochure), shown at /portfolio. Links point at the matching service and industry pages.
 */

export const profileServices = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "ERP & CRM", href: "/services/erp-development" },
  { label: "Mobile App", href: "/services/mobile-app-development" },
  { label: "Custom Software", href: "/services/custom-software" },
  { label: "E-commerce", href: "/services/ecommerce-development" },
  { label: "Desktop App", href: "/services/custom-software" },
] as const;

export const about = {
  kicker: "Innovation • Technology • Business Growth",
  title: "Your Vision. Our Engineering.",
  subtitle: "Transforming business ideas into powerful digital solutions.",
  paragraphs: [
    "Mecatronix Software Development is a technology-driven software development company based in Coimbatore, India, specializing in building modern, scalable, and intelligent digital solutions for businesses.",
    "We help startups, growing companies, and established organizations transform their ideas into high-performance websites, custom software applications, ERP & CRM systems, e-commerce platforms, and business automation solutions.",
    "Our approach combines innovative thinking, modern engineering, and a deep understanding of business needs to deliver technology that creates meaningful value.",
  ],
  closing: "We don't just develop software. We build digital solutions that empower businesses to grow.",
};

export const pillars = [
  {
    id: "story",
    label: "Our Story",
    title: "Built on passion. Driven by purpose.",
    text: [
      "Mecatronix was born from a passion for technology and a vision to make powerful digital solutions accessible to businesses of every size.",
      "Businesses need more than software. They need reliable technology partners who understand their challenges, simplify complex processes, and create solutions that deliver real business value.",
    ],
    quote: "Understand the business. Engineer the solution. Create lasting value.",
  },
  {
    id: "vision",
    label: "Our Vision",
    title: "Creating a smarter digital future.",
    text: [
      "To become a trusted technology partner for businesses worldwide by delivering innovative, scalable, and future-ready digital solutions that accelerate growth, inspire innovation, and contribute to a smarter, more connected world.",
    ],
  },
  {
    id: "mission",
    label: "Our Mission",
    title: "Empowering businesses through technology.",
    text: [
      "To transform business challenges into opportunities through customized software development, intelligent automation, and seamless digital experiences.",
      "We deliver reliable, efficient, and user-focused technology that simplifies operations, enhances productivity, strengthens customer engagement, and supports sustainable growth.",
    ],
  },
] as const;

export const differences = [
  { title: "Business-First Thinking", text: "We understand your challenges and objectives before designing the technology." },
  { title: "Solutions Built Around You", text: "Every solution is developed to align with your specific business requirements and operational workflows." },
  { title: "Modern & Scalable Engineering", text: "We build applications using contemporary technologies and maintainable architectures designed for future growth." },
  { title: "Transparent Collaboration", text: "Clear communication, defined milestones, and collaborative decision-making are essential to successful projects." },
  { title: "Committed to Long-Term Value", text: "Our focus extends beyond launching a product to building software that keeps supporting your evolving business." },
] as const;

export const challenges = [
  { challenge: "Limited Digital Presence", solution: "Modern Websites & Web Applications", text: "Professional, responsive websites that strengthen brand credibility, attract customers, and improve online visibility.", href: "/services/web-development" },
  { challenge: "Time-Consuming Manual Operations", solution: "Business Process Automation", text: "We automate repetitive tasks and streamline workflows to reduce manual effort, save time, and improve productivity.", href: "/services/ai-automation" },
  { challenge: "Disconnected Business Information", solution: "Integrated ERP Systems", text: "We connect essential operations through centralized platforms, enabling better data management and informed decisions.", href: "/services/erp-development" },
  { challenge: "Inefficient Customer & Sales Management", solution: "Intelligent CRM Systems", text: "We simplify lead tracking, customer management, and sales processes to strengthen relationships and improve follow-ups.", href: "/services/erp-development" },
  { challenge: "Limited Online Sales Opportunities", solution: "Customized E-commerce Platforms", text: "User-friendly online stores that expand customer reach, simplify orders, and create new sales opportunities.", href: "/services/ecommerce-development" },
  { challenge: "Outdated & Inflexible Technology", solution: "Scalable Custom Software", text: "Secure, flexible, and future-ready applications designed to adapt to changing business requirements.", href: "/services/custom-software" },
] as const;

export const approach = ["Understand", "Strategize", "Engineer", "Transform"] as const;

export const values = [
  { title: "Greater Efficiency", text: "Simplified workflows and reduced manual work." },
  { title: "Better Visibility", text: "Organized business data and operations." },
  { title: "Stronger Customer Engagement", text: "Improved digital experiences." },
  { title: "Smarter Operations", text: "Connected systems and automated processes." },
  { title: "Future-Ready Growth", text: "Scalable and adaptable technology." },
] as const;

export const expertise = [
  { slug: "web-development", title: "Website & Web Application Development", text: "Modern, responsive, high-performance websites that strengthen your digital presence and create meaningful customer experiences.", image: "/assets/services/web.jpg" },
  { slug: "custom-software", title: "Custom Software Development", text: "Tailored applications that simplify business operations, automate workflows, and improve productivity.", image: "/assets/services/software.jpg" },
  { slug: "mobile-app-development", title: "Mobile Application Development", text: "Intuitive mobile applications that connect businesses with customers and enable seamless digital experiences.", image: "/assets/services/mobile.jpg" },
  { slug: "ecommerce-development", title: "E-commerce Development", text: "Secure, user-friendly online stores that simplify shopping, streamline order management, and expand opportunities.", image: "/assets/services/ecommerce.jpg" },
  { slug: "erp-development", title: "ERP, CRM & Business Management", text: "Integrated management systems that connect operations, organize business data, and support smarter decision-making.", image: "/assets/services/erp.jpg" },
  { slug: "ai-automation", title: "AI & Business Automation", text: "Intelligent integrations and automated workflows that reduce repetitive tasks and improve operational efficiency.", image: "/assets/services/ai.jpg" },
] as const;

export const industriesServed = [
  { title: "Manufacturing & Textiles", text: "Production management, inventory tracking, and business automation.", image: "/assets/industries/manufacturing.jpg", href: "/industries/manufacturing" },
  { title: "Retail & E-commerce", text: "Online stores, billing applications, and customer management.", image: "/assets/industries/retail.jpg", href: "/industries/retail" },
  { title: "Education & Institutions", text: "School websites, admission systems, and administrative platforms.", image: "/assets/industries/education.jpg", href: "/industries/education" },
  { title: "Export & Trading", text: "Corporate websites, digital catalogues, and business management tools.", image: "/assets/industries/textiles.jpg", href: "/industries/textiles" },
  { title: "Logistics & Distribution", text: "Order management, delivery tracking, and operational reporting.", image: "/assets/industries/logistics.jpg", href: "/industries/logistics" },
  { title: "Startups & Professional Services", text: "Custom applications, digital platforms, and scalable business solutions.", image: "/assets/industries/startups.jpg", href: "/industries/startups" },
] as const;

export const reasons = [
  { title: "Business-First Approach", text: "We understand your objectives before developing the right solution." },
  { title: "Customized Solutions", text: "Technology tailored to your unique requirements and workflows." },
  { title: "Modern Engineering", text: "Reliable, scalable, and maintainable applications built using contemporary technologies." },
  { title: "Transparent Communication", text: "Clear project discussions, defined milestones, and collaborative development." },
  { title: "User-Centered Design", text: "Intuitive digital experiences focused on functionality and usability." },
  { title: "Long-Term Partnership", text: "Continued improvement and support tailored to your evolving requirements." },
] as const;

export const processSteps = [
  { title: "Discover", text: "Understand your business, challenges, and objectives." },
  { title: "Plan", text: "Define requirements, architecture, scope, and project milestones." },
  { title: "Design", text: "Create modern, intuitive, and user-focused interfaces." },
  { title: "Develop", text: "Build reliable software with clean architecture and integrated functionality." },
  { title: "Test & Launch", text: "Validate essential workflows and deploy the solution." },
  { title: "Support & Improve", text: "Provide guidance, maintenance, and improvements as agreed." },
] as const;

export const technology = [
  { group: "Frontend Development", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { group: "Backend Development", items: ["Node.js", "NestJS", "REST APIs"] },
  { group: "Database Solutions", items: ["PostgreSQL", "MongoDB"] },
  { group: "Mobile Applications", items: ["React Native"] },
  { group: "Cloud & Deployment", items: ["Vercel", "Cloudflare", "Cloud infrastructure"] },
] as const;
