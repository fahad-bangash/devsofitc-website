import {
  Award,
  Building2,
  Compass,
  FlaskConical,
  GraduationCap,
  Gauge,
  Hammer,
  Handshake,
  HeartPulse,
  Hotel,
  Landmark,
  Layers,
  LifeBuoy,
  Lightbulb,
  MessagesSquare,
  Palette,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  Truck,
  Users,
  type LucideIcon,
} from "lucide-react";

type Item = { title: string; text: string; icon: LucideIcon };

/** Trust & value pillars. Deliberately qualitative: no unverified numbers. */
export const values: Item[] = [
  { title: "Innovation", text: "We bring modern technology, including AI, to problems where it creates real value.", icon: Lightbulb },
  { title: "Quality", text: "Clean code, reviews and testing are part of every sprint, not an afterthought.", icon: Award },
  { title: "Experienced engineering", text: "Senior-minded engineers who think about architecture, security and scale.", icon: Hammer },
  { title: "Client-focused", text: "Your goals set the priorities. We explain trade-offs in plain language.", icon: Target },
  { title: "Long-term partnership", text: "We stay after launch to support, improve and grow what we built together.", icon: Handshake },
];

export const reasons: Item[] = [
  { title: "Tailored solutions", text: "No templates passed off as custom work. Every solution is shaped around your users, workflows and goals.", icon: Compass },
  { title: "Modern technology", text: "Proven, current stacks such as Next.js, React, Node.js, Python and the major clouds, chosen for fit rather than fashion.", icon: Sparkles },
  { title: "Scalable architecture", text: "Systems designed to handle growth in users, data and features without costly rewrites.", icon: Layers },
  { title: "Quality assurance", text: "Automated tests, code reviews and structured QA catch issues before your customers do.", icon: ShieldCheck },
  { title: "Transparent communication", text: "Regular demos, clear progress updates and honest estimates. You always know where things stand.", icon: MessagesSquare },
  { title: "Ongoing support", text: "Maintenance, monitoring and improvement plans that keep your product healthy after launch.", icon: LifeBuoy },
];

export const processSteps: Item[] = [
  { title: "Discovery & Consultation", text: "We learn about your business, users and goals, and clarify what success looks like.", icon: Search },
  { title: "Planning & Strategy", text: "We define scope, architecture, milestones and a realistic delivery roadmap.", icon: Compass },
  { title: "UI/UX Design", text: "We map user flows and design interfaces, validated with clickable prototypes.", icon: Palette },
  { title: "Development", text: "We build in short iterations with regular demos so you see progress early and often.", icon: Hammer },
  { title: "Testing & Quality Assurance", text: "Automated and manual testing for functionality, performance, security and accessibility.", icon: FlaskConical },
  { title: "Deployment & Support", text: "A smooth launch, followed by monitoring, maintenance and continuous improvement.", icon: Rocket },
];

export type Industry = Item & { slug: string; solutions: string[] };

export const industries: Industry[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    icon: HeartPulse,
    text: "Patient-friendly digital experiences and secure systems that respect sensitive health data.",
    solutions: ["Appointment & booking platforms", "Telehealth and patient portals", "Clinic management systems", "Health data dashboards"],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    icon: Building2,
    text: "Property platforms and tools that help agents list faster and buyers decide with confidence.",
    solutions: ["Property listing portals", "CRM for agents and brokers", "Virtual tour integrations", "Lead capture & chat assistants"],
  },
  {
    slug: "ecommerce-retail",
    title: "E-commerce & Retail",
    icon: ShoppingBag,
    text: "Fast storefronts, marketplaces and inventory integrations that turn browsers into buyers.",
    solutions: ["Custom and headless storefronts", "Multi-vendor marketplaces", "Inventory & ERP sync", "Personalized recommendations"],
  },
  {
    slug: "education",
    title: "Education",
    icon: GraduationCap,
    text: "Learning platforms and school management tools that make teaching and learning easier.",
    solutions: ["Learning management systems", "Online course platforms", "Student & school portals", "AI study assistants"],
  },
  {
    slug: "finance",
    title: "Finance",
    icon: Landmark,
    text: "Secure, compliant-minded applications for payments, lending, accounting and reporting.",
    solutions: ["Fintech web and mobile apps", "Payment integrations", "Reporting & analytics dashboards", "Document processing automation"],
  },
  {
    slug: "logistics",
    title: "Logistics",
    icon: Truck,
    text: "Visibility and automation across fleets, shipments and warehouses.",
    solutions: ["Shipment tracking portals", "Fleet & route management", "Warehouse management tools", "Carrier and ERP integrations"],
  },
  {
    slug: "hospitality",
    title: "Hospitality",
    icon: Hotel,
    text: "Guest-centric booking, ordering and operations tools for hotels, restaurants and travel.",
    solutions: ["Booking & reservation systems", "Online ordering platforms", "Guest messaging assistants", "Operations dashboards"],
  },
  {
    slug: "startups-saas",
    title: "Startups & SaaS",
    icon: Rocket,
    text: "From validated MVP to scalable platform, an engineering partner for ambitious founders.",
    solutions: ["MVP development", "SaaS platforms & billing", "Product design", "Scaling & DevOps"],
  },
];

export const aboutPrinciples: Item[] = [
  { title: "Outcomes over output", text: "We measure success by the impact on your business, not lines of code or hours logged.", icon: Gauge },
  { title: "Honest partnership", text: "Clear estimates, candid advice and no surprises. If something isn't right for you, we'll say so.", icon: Handshake },
  { title: "Craft and care", text: "We sweat the details: performance, accessibility, security and maintainability.", icon: Award },
  { title: "People first", text: "Technology serves people. We design for the humans who use and maintain what we build.", icon: Users },
];
