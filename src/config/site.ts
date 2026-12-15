import { loginUrl } from "@/lib/site-urls";
export const siteConfig = {
  brandName: "CODEXA AGENCY",
  tagline: "Where Ideas Become Digital Reality",
  coreIdentity: ["AI", "Development", "Cybersecurity"],
  brandPhrase: ["Learn", "Build", "Deploy", "Grow"],
  internshipUrl: "https://www.codeaxisapply.xyz",
  internshipHelperText: "Applications are handled through our official application portal.",
  
  contact: {
    ashu: {
      name: "Ashu",
      role: "Founder & Full-Stack Developer",
      phone: "8897901413",
      image: "/assets/images/founder.jpeg",
      details: [
        "AI Workflow Engineer",
        "Creator of EDITH AI Agent",
        "Creator of CODEXA IDE",
        "AI-Assisted Development",
        "Hosting & Deployment",
        "Secure Portals",
        "3D Websites",
        "Cybersecurity Awareness",
        "Developer Community Builder"
      ],
      quote: "Vision creates companies. Execution builds them."
    },
    sanjay: {
      name: "B. Sanjay",
      role: "Co-Founder & Operations Lead",
      phone: "7075920852",
      image: "/assets/images/co-founder.jpeg",
      details: [
        "Platform Architecture",
        "Operations Leadership",
        "Team Coordination",
        "Product Scaling",
        "Ecosystem Growth",
        "Client Solutions"
      ],
      quote: "Precision execution turns bold ideas into reality."
    },
    kishore: {
      name: "Kishore",
      role: "CEO & Executive Strategy",
      phone: "7075800951",
      image: "/assets/images/ceo.jpeg",
      details: [
        "Executive Strategy",
        "Enterprise Delivery",
        "Business Growth",
        "Technology Innovation",
        "Global Client Operations",
        "Strategic Partnerships"
      ],
      quote: "Vision creates companies. Relentless engineering scales them."
    },
    get deepak() {
      return this.sanjay;
    },
    get venu() {
      return this.kishore;
    }
  },
  
  links: {
    whatsapp: "https://wa.me/918897901413",
    github: "https://github.com/codexa-agency",
    privacyPolicy: "/privacy",
    termsOfService: "/terms",
    login: loginUrl()
  },

  images: {
    logo: "/assets/images/logo.jpeg",
    heroMain: "/assets/images/hero.jpeg",
    heroCenter: "/assets/images/cd6b99faa3b32d7b80a2012050eb76e0.jpg",
    heroSwingRight: "/assets/images/ceb0a9e38c4590f8fb6f411f0f6aa2a5.jpg",
    rooftopWide: "/assets/images/ed14ea822462d93c926056fcfd9db4c5 (1).jpg",
    servicesAction: "/assets/images/4e56a053e3ee0019b13c19c5b3f614fe.jpg",
    cybersecurityPose: "/assets/images/2455caf42d9db24ff7c635a591f45ccb.jpg",
    internshipPose: "/assets/images/4d7b4119aad96174515b68d7f460a986.jpg",
    contactRooftop: "/assets/images/9f15564ad2221f371987883d61241f4b.jpg",
    endingSwing: "/assets/images/ed14ea822462d93c926056fcfd9db4c5 (1).jpg",
    cityBgDesktop: "/assets/images/ceb0a9e38c4590f8fb6f411f0f6aa2a5.jpg",
    cityBgMobile: "/assets/images/ceb0a9e38c4590f8fb6f411f0f6aa2a5.jpg",
    webOverlay: "/assets/images/web-overlay.png"
  },

  services: [
    {
      id: "ai-dev",
      title: "AI Development",
      description: "Custom Large Language Model fine-tuning, retrieval-augmented generation (RAG), and agentic workflows integrated directly into your products.",
      icon: "Cpu"
    },
    {
      id: "web-dev",
      title: "Web Development",
      description: "Ultra-fast, responsive, cinematic websites and web applications engineered using Next.js, React, and modern rendering patterns.",
      icon: "Globe"
    },
    {
      id: "mobile-dev",
      title: "Mobile App Development",
      description: "Native and cross-platform mobile apps for iOS and Android built for fluid performance, touch responsiveness, and offline readiness.",
      icon: "Smartphone"
    },
    {
      id: "fullstack-apps",
      title: "Full Stack Applications",
      description: "End-to-end applications combining secure, database-backed REST/GraphQL APIs with state-of-the-art responsive frontends.",
      icon: "Layers"
    },
    {
      id: "admin-dashboards",
      title: "Admin Dashboards",
      description: "Data-dense management control panels, complete with interactive charts, real-time metrics, user access controls, and logs.",
      icon: "LayoutDashboard"
    },
    {
      id: "uiux-design",
      title: "UI/UX Design",
      description: "Premium digital design systems featuring glassmorphic interfaces, red-lit 3D perspective layers, and high-fidelity motion prototypes.",
      icon: "Palette"
    },
    {
      id: "api-dev",
      title: "API Development",
      description: "Robust, scalable, and documented backend APIs using modern microservice architectures, securing high-throughput traffic.",
      icon: "Code2"
    },
    {
      id: "database-systems",
      title: "Database Systems",
      description: "Relational and document database design, query optimization, migration management, and caching strategies (PostgreSQL, SQLite, Redis).",
      icon: "Database"
    },
    {
      id: "automation-systems",
      title: "Automation Systems",
      description: "Automated business workflows, scraper bots, event schedules, and automated CI/CD deployment pipelines to cut operational costs.",
      icon: "Zap"
    },
    {
      id: "discord-bots",
      title: "Discord Bots",
      description: "Fully custom Discord bots featuring command interaction, moderation pipelines, subscription gateways, and API integrations.",
      icon: "MessageSquareText"
    },
    {
      id: "cloud-deployment",
      title: "Cloud Deployment",
      description: "Secure hosting, global CDN distribution, edge serverless execution, and container orchestration across AWS, Vercel, and VPS.",
      icon: "Cloud"
    },
    {
      id: "cyber-awareness",
      title: "Cybersecurity Awareness",
      description: "Comprehensive code auditing, penetration testing, DDoS resilience setup, access control auditing, and standard security practices.",
      icon: "ShieldAlert"
    }
  ],

  capabilities: [
    "Premium Websites",
    "Business Websites",
    "Portfolio Websites",
    "E-Commerce",
    "Full Stack Applications",
    "Admin Dashboards",
    "Mobile Apps",
    "UI/UX Design",
    "API Development",
    "Database Systems",
    "Cloud Hosting",
    "Deployment",
    "Discord Bots",
    "AI Automation",
    "Security Audits",
    "Firewall Systems",
    "IP Protection",
    "Access Control",
    "Monitoring",
    "Custom Tools"
  ],

  roadmap: [
    "AI-Powered Full Stack Engineering (FSE)",
    "Agentic AI & Intelligent Automation (AIA)",
    "Cyber Defence & Security Engineering (CSE)",
    "Data Intelligence & Analytics (DIA)",
    "Cloud & DevOps Engineering (CDE)"
  ],

  process: [
    {
      step: "01",
      title: "Idea",
      description: "We dive deep into your goals, scoping technical architecture, defining product needs, and laying out a clear development blueprint.",
      icon: "Lightbulb"
    },
    {
      step: "02",
      title: "Design",
      description: "Crafting beautiful 3D-inspired responsive mockups, detailing user experience maps, and defining a premium dark-red branding guide.",
      icon: "Paintbrush"
    },
    {
      step: "03",
      title: "Development",
      description: "Engineering features in sprints using modular, clean code, integrating AI systems, and connecting database and third-party APIs.",
      icon: "Terminal"
    },
    {
      step: "04",
      title: "Testing",
      description: "Rigorous debugging, automated test suites, performance bottleneck checks, cross-device responsiveness verification, and security audits.",
      icon: "Activity"
    },
    {
      step: "05",
      title: "Deployment",
      description: "Pushing production builds to optimized edge-network nodes, setting up SSL/firewalls, and going live with zero-downtime rollouts.",
      icon: "Send"
    },
    {
      step: "06",
      title: "Support",
      description: "Continuous monitoring, package updates, performance tuning, and expanding feature capacity to fuel your long-term digital growth.",
      icon: "LifeBuoy"
    }
  ]
};
