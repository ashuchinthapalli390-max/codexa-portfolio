/**
 * CodeXa Agency — main public website content.
 * Single source for every homepage section. Internal dashboards, registrations, financial
 * records and management systems are never part of the main site.
 *
 * PUBLICATION NOTE: the Second CEO profile, proposed products, expanded services and project
 * visibility must be verified before final publication.
 */

export const DOMAIN = "codxa-agency.online";
const sub = (s: string) => `https://${s}.${DOMAIN}`;

/** Other CodeXa sites. Buttons on the main site only link out to these — no forms here. */
export const SITES = {
  apply: sub("apply"),
  intern: sub("intern"),
  admin: sub("admin"),
  dash: sub("dash"),
  store: sub("store"),
  ide: sub("ide"),
  id: sub("id"),
  docs: sub("docs"),
  support: sub("support"),
  status: sub("status"),
  contact: sub("contact"),
};

/** Contact lives on its own site; every "Contact" button on the main site goes there. */
export const CONTACT_URL = SITES.contact;
/** A leader's details page on the contact site. */
export const leaderUrl = (slug: string) => `${SITES.contact}/leadership/${slug}`;

export const agency = {
  name: "CodeXa Agency",
  domain: DOMAIN,
  tagline: "Where Ideas Become Digital Reality",
  motto: ["Learn", "Build", "Deploy", "Grow"],
  verticals: ["Artificial Intelligence", "Development", "Cybersecurity"],
  region: "India",
  github: "https://github.com/codexa-agency",
};

/* ── 01 Navigation ─────────────────────────────────────────────── */
export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "services", label: "Services" },
  { id: "products", label: "Products" },
  { id: "leadership", label: "Leadership" },
  { id: "technologies", label: "Technologies" },
  { id: "solutions", label: "Solutions" },
  { id: "internships", label: "Internships" },
  { id: "research", label: "Research & Development" },
  { id: "careers", label: "Careers" },
  { id: "resources", label: "Resources" },
  { id: "ecosystem", label: "Ecosystem" },
] as const;
// "Contact" is shown in the navigation too, but links out to CONTACT_URL.

/* ── 02 About ──────────────────────────────────────────────────── */
export const ABOUT = {
  statement:
    "CodeXa Agency is a technology-driven digital agency focused on building intelligent applications, high-performance websites, scalable software, AI-powered solutions and secure digital ecosystems.",
  hot: ["intelligent", "high-performance", "scalable", "AI-powered", "secure"],
  mission: "Transform ideas into reliable, intelligent and scalable digital solutions.",
  vision: "Build an innovative technology ecosystem that empowers businesses, developers, creators and future engineers.",
  values: ["Innovation", "Quality", "Integrity", "Security", "Collaboration", "Creativity", "Continuous Learning"],
};

/* ── 03 Services ───────────────────────────────────────────────── */
export const SERVICES: { title: string; icon: string; d: string }[] = [
  { title: "Web Development", icon: "Globe", d: "Fast, responsive websites and web applications built on modern frameworks." },
  { title: "Mobile App Development", icon: "Smartphone", d: "Android and cross-platform apps with smooth, native-feeling interfaces." },
  { title: "Desktop Application Development", icon: "Monitor", d: "Reliable desktop software for Windows and cross-platform workstations." },
  { title: "Full Stack Development", icon: "Layers", d: "End-to-end products: frontend, backend, database and deployment." },
  { title: "Artificial Intelligence Development", icon: "Cpu", d: "LLM, generative AI and RAG systems built into real products." },
  { title: "AI Agents & Automation", icon: "Bot", d: "Agentic workflows that plan, act and automate repetitive work." },
  { title: "Cybersecurity Solutions", icon: "ShieldCheck", d: "Security reviews, access control and hardened architectures." },
  { title: "Discord Bot Development", icon: "MessageSquareText", d: "Custom bots for moderation, community tools and integrations." },
  { title: "UI/UX Design", icon: "Palette", d: "Clear, premium interfaces with motion and design systems." },
  { title: "Cloud & DevOps Engineering", icon: "Cloud", d: "CI/CD, containers, hosting and monitoring for dependable releases." },
  { title: "API Development & Integration", icon: "Code2", d: "Documented, secure APIs and third-party service integrations." },
  { title: "Database Engineering", icon: "Database", d: "Schema design, performance tuning, migrations and caching." },
  { title: "Business Automation", icon: "Workflow", d: "Automated business processes that cut manual operations." },
  { title: "SaaS Development", icon: "Boxes", d: "Multi-tenant software products with subscriptions and dashboards." },
  { title: "E-Commerce Development", icon: "ShoppingCart", d: "Online stores with catalogues, carts and payment flows." },
  { title: "ERP & CRM Solutions", icon: "Building2", d: "Systems to manage operations, customers and teams in one place." },
  { title: "Developer Tools", icon: "Terminal", d: "IDE features, CLIs, SDKs and tooling that speed up engineering." },
  { title: "Creator & Streaming Solutions", icon: "Radio", d: "Websites, overlays and tools for creators and live streamers." },
  { title: "Gaming & Community Solutions", icon: "Gamepad2", d: "Community platforms and management tools for gaming groups." },
  { title: "Interactive 3D Website Development", icon: "Box", d: "Immersive WebGL and scroll-driven 3D web experiences." },
  { title: "Software Maintenance & Support", icon: "LifeBuoy", d: "Updates, fixes, monitoring and long-term product care." },
];

/* ── 04 Leadership ─────────────────────────────────────────────── */
export type Leader = {
  slug: string;
  /** username of the public team profile (photo, bio, skills, social links come from it) */
  username?: string;
  name: string;
  designation: string;
  tier: "main" | "extended";
  responsibilities: string[];
  expertise: string[];
};

export const LEADERSHIP: Leader[] = [
  {
    slug: "ashu-chinthapalli",
    username: "ashu",
    name: "Ashu Chinthapalli",
    designation: "Founder & Lead Architect",
    tier: "main",
    responsibilities: ["Company vision and direction", "Platform and product architecture", "Engineering leadership"],
    expertise: ["AI Systems", "Full Stack Architecture", "Developer Tools", "3D Web"],
  },
  {
    slug: "b-sanjay",
    username: "sanjay",
    name: "B. Sanjay",
    designation: "Co-Founder",
    tier: "main",
    responsibilities: ["Operations leadership", "Team coordination", "Ecosystem growth"],
    expertise: ["Operations", "Product Scaling", "Client Solutions"],
  },
  {
    slug: "katla-kishore",
    username: "kishore",
    name: "Katla Kishore",
    designation: "Chief Executive Officer",
    tier: "main",
    responsibilities: ["Executive strategy", "Business growth", "Strategic partnerships"],
    expertise: ["Strategy", "Delivery", "Partnerships"],
  },
  {
    slug: "g-bhanu-prasad",
    name: "G. Bhanu Prasad",
    designation: "Second Chief Executive Officer",
    tier: "main",
    responsibilities: ["Executive operations", "Project delivery oversight", "Business development"],
    expertise: ["Execution", "Operations", "Growth"],
  },
  {
    slug: "amrutha-divvela",
    username: "amrutha",
    name: "Amrutha Divvela",
    designation: "Chief Technology Officer",
    tier: "main",
    responsibilities: ["Technology roadmap", "Engineering standards", "Technical reviews"],
    expertise: ["Software Engineering", "Architecture", "Quality"],
  },
  {
    slug: "r-vyshnavi",
    username: "vyshnavi",
    name: "R. Vyshnavi",
    designation: "Human Resources & Authorized Signatory",
    tier: "main",
    responsibilities: ["People and hiring", "Internship administration", "Authorized signatory"],
    expertise: ["Human Resources", "Talent", "Compliance"],
  },
  {
    slug: "varun-parlapalli",
    username: "varun",
    name: "Varun Parlapalli",
    designation: "Chief Operating Officer",
    tier: "extended",
    responsibilities: ["Day-to-day operations", "Process management", "Cross-team delivery"],
    expertise: ["Operations", "Process", "Coordination"],
  },
];

/* ── 05 Products ───────────────────────────────────────────────── */
export type Product = {
  name: string;
  category: string;
  description: string;
  features: string[];
  status: string;
  /** official website; null until it is published */
  url: string | null;
  icon: string;
  screenshots?: string[];
  /** shown on the homepage; everything else is on the CodeXa Store */
  featured?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    name: "CodeXa IDE",
    category: "AI-powered development environment",
    description: "A development environment with built-in AI for writing, reviewing and shipping code faster.",
    features: ["AI code assistance", "Project-aware context", "Integrated developer tools"],
    status: "In development",
    url: SITES.ide,
    icon: "Code2",
    featured: true,
  },
  {
    name: "NEXA AI",
    category: "AI agents and automation",
    description: "AI agents that automate multi-step tasks and business workflows.",
    features: ["Agentic task execution", "Workflow automation", "Tool integrations"],
    status: "In development",
    url: null,
    icon: "Bot",
    featured: true,
  },
  {
    name: "EDITH AI",
    category: "Artificial intelligence assistant",
    description: "A personal AI assistant for everyday work, research and productivity.",
    features: ["Conversational assistant", "Task help", "Knowledge answers"],
    status: "In development",
    url: null,
    icon: "Sparkles",
  },
  {
    name: "PayXa",
    category: "Payment technology",
    description: "Payment technology for secure, verifiable online transactions.",
    features: ["Payment verification", "Order tracking", "Secure processing"],
    status: "In development",
    url: null,
    icon: "CreditCard",
  },
  {
    name: "CreaXa",
    category: "Creative digital tools",
    description: "Creative tools for designers, creators and digital content.",
    features: ["Creative workflows", "Asset tools", "Creator utilities"],
    status: "Coming soon",
    url: null,
    icon: "Palette",
  },
  {
    name: "SaveXa",
    category: "Digital utilities",
    description: "Digital utilities that simplify everyday online tasks.",
    features: ["Everyday utilities", "Fast and lightweight", "Cross-device"],
    status: "In development",
    url: null,
    icon: "Download",
  },
  {
    name: "CodeXa Connect",
    category: "Communication platform",
    description: "A communication platform for teams and communities.",
    features: ["Team messaging", "Groups and channels", "Notifications"],
    status: "Coming soon",
    url: null,
    icon: "MessagesSquare",
  },
  {
    name: "CodeXa Mobile",
    category: "Mobile application",
    description: "The CodeXa mobile app for the team: attendance, messages, project updates and notifications.",
    features: ["Attendance", "Team messages", "Push notifications"],
    status: "Available · Android",
    url: SITES.store,
    icon: "Smartphone",
    screenshots: ["/appstore/screenshot-1.png", "/appstore/screenshot-2.png", "/appstore/screenshot-3.png"],
    featured: true,
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);

/* ── 07 Technologies ───────────────────────────────────────────── */
export const TECHNOLOGIES: { category: string; items: string[] }[] = [
  { category: "Programming", items: ["Python", "Java", "JavaScript", "TypeScript", "C", "C++"] },
  { category: "Frontend", items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Express.js", "FastAPI"] },
  { category: "Database", items: ["PostgreSQL", "MySQL", "SQLite", "Redis"] },
  { category: "Mobile", items: ["Flutter", "Dart", "React Native"] },
  { category: "AI", items: ["LLMs", "Generative AI", "AI Agents", "RAG"] },
  { category: "Cloud", items: ["Vercel", "Cloudflare", "AWS", "Railway"] },
  { category: "DevOps", items: ["Docker", "Kubernetes", "Git", "GitHub", "CI/CD"] },
  { category: "Animation", items: ["Three.js", "GSAP", "WebGL", "Framer Motion"] },
  { category: "Security", items: ["Linux", "OAuth", "Authentication", "Access Control"] },
  { category: "Integrations", items: ["Google APIs", "Discord API", "YouTube API"] },
];

/* ── 08 Business solutions ─────────────────────────────────────── */
export const SOLUTIONS: { industry: string; solution: string; icon: string }[] = [
  { industry: "Startups", solution: "MVPs and product development", icon: "Rocket" },
  { industry: "Businesses", solution: "Websites and business management software", icon: "Briefcase" },
  { industry: "Enterprises", solution: "Scalable digital solutions", icon: "Building2" },
  { industry: "Education", solution: "Educational and learning platforms", icon: "GraduationCap" },
  { industry: "Content Creators", solution: "Creator websites and streaming solutions", icon: "Radio" },
  { industry: "Gaming", solution: "Gaming communities and management platforms", icon: "Gamepad2" },
  { industry: "E-Commerce", solution: "Online shopping platforms", icon: "ShoppingCart" },
  { industry: "Developers", solution: "Development environments and APIs", icon: "Terminal" },
  { industry: "Communities", solution: "Automation and management tools", icon: "Users" },
  { industry: "AI & Automation", solution: "Intelligent business workflows", icon: "Bot" },
];

/* ── 09 Internship ─────────────────────────────────────────────── */
export const INTERNSHIP = {
  program: "CodeXa Developer Internship",
  mode: "Remote",
  duration: "2 Months",
  domains: [
    { code: "FSE", name: "AI-Powered Full Stack Engineering" },
    { code: "AIA", name: "Agentic AI & Intelligent Automation" },
    { code: "CSE", name: "Cyber Defence & Security Engineering" },
    { code: "DIA", name: "Data Intelligence & Analytics" },
    { code: "CDE", name: "Cloud & DevOps Engineering" },
  ],
  benefits: [
    "Live technical training",
    "Structured curriculum",
    "Practical projects",
    "Assignments",
    "Assessments",
    "Mentorship",
    "Approved AI tools",
    "Developer tools",
    "ID cards",
    "Eligibility-based certificates",
  ],
  /** "Explore Internships" opens the internship site — applications never happen on the main site */
  url: SITES.intern,
};

/* ── 10 Research & development ─────────────────────────────────── */
export const RESEARCH = [
  "Artificial Intelligence",
  "Agentic Systems",
  "Software Engineering",
  "Cybersecurity Research",
  "Developer Tools",
  "Cloud Infrastructure",
  "Intelligent Automation",
  "Interactive Web Technologies",
  "Cross-Platform Applications",
];

/* ── 11 Process ────────────────────────────────────────────────── */
export const PROCESS: { step: string; title: string; d: string; icon: string; code: string[] }[] = [
  { step: "01", title: "Idea & Requirements", icon: "Lightbulb", d: "We understand your goals, users and the problem to solve.", code: ["scope.define({ goals, users })", "requirements.collect()", "→ brief.ready"] },
  { step: "02", title: "Research & Planning", icon: "Search", d: "We research the space and plan scope, milestones and stack.", code: ["research.market()", "plan.milestones()", "→ roadmap.ready"] },
  { step: "03", title: "Architecture & Design", icon: "PenTool", d: "System architecture and interface design before a line of code.", code: ["arch.blueprint()", "ui.design(flows)", "→ prototype.ready"] },
  { step: "04", title: "Development", icon: "Terminal", d: "Clean, modular engineering in focused sprints.", code: ["git checkout -b feature/core", "api.connect(db, ai)", "→ sprint.ship()"] },
  { step: "05", title: "Testing & Security", icon: "ShieldCheck", d: "Functional, performance and security testing on every release.", code: ["test.run --e2e --perf", "audit.security()", "→ all checks passed"] },
  { step: "06", title: "Deployment", icon: "Send", d: "Production releases on reliable, monitored infrastructure.", code: ["build --prod", "deploy --edge --ssl", "→ live in production"] },
  { step: "07", title: "Maintenance & Support", icon: "LifeBuoy", d: "Updates, monitoring and improvements after launch.", code: ["monitor.watch(uptime)", "deps.update()", "→ scale.next()"] },
];

/* ── 12 Why CodeXa ─────────────────────────────────────────────── */
export const WHY = [
  "Modern Technology",
  "Innovative Engineering",
  "Custom Solutions",
  "AI-Powered Development",
  "Professional Design",
  "Security-Focused Architecture",
  "Scalable Applications",
  "Reliable Support",
  "Continuous Improvement",
];

/* ── 13 Careers ────────────────────────────────────────────────── */
export const CAREERS = {
  intro: "Build real products with a team that ships AI, software and security work every day.",
  points: ["Career opportunities", "Available positions", "Working culture", "Internship opportunities", "Technical growth", "Professional development"],
  url: SITES.apply,
};

/* ── 14 Resources ──────────────────────────────────────────────── */
export const RESOURCES = [
  { title: "Technical Blogs", icon: "PenLine" },
  { title: "Engineering Articles", icon: "FileText" },
  { title: "Development Guides", icon: "BookOpen" },
  { title: "Public Documentation", icon: "Library" },
  { title: "Product Updates", icon: "Megaphone" },
  { title: "Release Notes", icon: "GitBranch" },
  { title: "Announcements", icon: "Bell" },
  { title: "Frequently Asked Questions", icon: "HelpCircle" },
];

/** Frequently asked questions shown in Resources. Answers describe only what the main site offers. */
export const FAQ: { category: "General" | "Services" | "Internships" | "Contact & Support"; q: string; a: string }[] = [
  {
    category: "General",
    q: "What is CodeXa Agency?",
    a: "CodeXa Agency is a technology-driven digital agency from India. We build intelligent applications, high-performance websites, scalable software, AI-powered solutions and secure digital ecosystems.",
  },
  {
    category: "General",
    q: "Who leads CodeXa Agency?",
    a: "CodeXa is led by Ashu Chinthapalli (Founder & Lead Architect), B. Sanjay (Co-Founder), Katla Kishore (CEO), G. Bhanu Prasad (Second CEO), Amrutha Divvela (CTO) and R. Vyshnavi (HR & Authorized Signatory), with Varun Parlapalli as COO. Select any leader in the Leadership section to see their full details on the CodeXa Contact site.",
  },
  {
    category: "General",
    q: "Where is CodeXa based?",
    a: "CodeXa Agency operates from India and works remotely with clients, developers and interns.",
  },
  {
    category: "Services",
    q: "What services does CodeXa provide?",
    a: "Web, mobile and desktop development, full stack engineering, AI and agent development, automation, cybersecurity, UI/UX design, cloud and DevOps, APIs, databases, SaaS, e-commerce, ERP/CRM, developer tools, 3D websites and ongoing maintenance.",
  },
  {
    category: "Services",
    q: "Can CodeXa build a complete product from scratch?",
    a: "Yes. We cover the full process: requirements, research and planning, architecture and design, development, testing and security, deployment, and maintenance after launch.",
  },
  {
    category: "Services",
    q: "Where can I see CodeXa products?",
    a: "Featured products are shown in the Products section. The full list, including apps and downloads, is on the CodeXa Store.",
  },
  {
    category: "Internships",
    q: "Does CodeXa offer internships?",
    a: "Yes. The CodeXa Developer Internship is a 2-month remote program with five domains: FSE, AIA, CSE, DIA and CDE.",
  },
  {
    category: "Internships",
    q: "How do I apply for the internship?",
    a: "Use the Explore Internships button. Applications are handled on the CodeXa Intern site, not on this website.",
  },
  {
    category: "Internships",
    q: "Do interns get a certificate?",
    a: "Interns who meet the program's eligibility criteria receive a certificate. Interns also get live training, mentorship, practical projects, assessments and an ID card.",
  },
  {
    category: "Contact & Support",
    q: "How do I start a project with CodeXa?",
    a: "Use the Contact button to reach the team on the CodeXa Contact site, or email contact@codxa-agency.online with what you want to build. The team will reply to discuss scope and next steps.",
  },
  {
    category: "Contact & Support",
    q: "Where do I log in?",
    a: "Use the Login button. Team members, interns and clients sign in on the CodeXa login site, which then opens their dashboard.",
  },
  {
    category: "Contact & Support",
    q: "Who do I contact for support or security issues?",
    a: "For product help write to support@codxa-agency.online. To report a security issue write to security@codxa-agency.online.",
  },
];

/* ── 15 Ecosystem ──────────────────────────────────────────────── */
/**
 * Public-facing CodeXa platforms only. Internal sites (admin, dashboard, ID, status) are
 * deliberately not listed on the main website.
 */
export const ECOSYSTEM = [
  { name: "CodeXa Agency", domain: DOMAIN, d: "Agency, services and projects" },
  { name: "CodeXa Apply", domain: `apply.${DOMAIN}`, d: "Careers and open positions" },
  { name: "CodeXa Intern", domain: `intern.${DOMAIN}`, d: "Developer internship program" },
  { name: "CodeXa Store", domain: `store.${DOMAIN}`, d: "CodeXa apps and downloads" },
  { name: "CodeXa IDE", domain: `ide.${DOMAIN}`, d: "AI-powered development environment" },
  { name: "CodeXa Docs", domain: `docs.${DOMAIN}`, d: "Guides and documentation" },
  { name: "CodeXa Support", domain: `support.${DOMAIN}`, d: "Help and customer support" },
  { name: "CodeXa Contact", domain: `contact.${DOMAIN}`, d: "Contact the team and leadership" },
];

/* ── 16 Contact ────────────────────────────────────────────────── */
export const CONTACT = [
  { purpose: "Founder", email: `ashu@${DOMAIN}` },
  { purpose: "General Inquiries", email: `contact@${DOMAIN}` },
  { purpose: "Internships", email: `internship@${DOMAIN}` },
  { purpose: "Customer Support", email: `support@${DOMAIN}` },
  { purpose: "Security", email: `security@${DOMAIN}` },
];

/** Legal pages on the main site (footer + legal page tabs). */
export const LEGAL_PAGES = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];
export const LEGAL_UPDATED = "14 December 2026";
