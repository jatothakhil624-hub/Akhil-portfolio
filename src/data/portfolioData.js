export const PORTFOLIO_DATA = {
  profile: {
    greeting: "HELLO, I'M",
    firstName: "JATOTH",
    lastName: "AKHIL",
    fullName: "Jatoth Akhil",
    title: "Full-Stack Developer",
    roles: ["Web Developer", "Tech Enthusiast", "Full-Stack Developer"],
    motto: ["BUILD", "INNOVATE", "INSPIRE"],
    location: "Hyderabad, India",
    email: "jatothakhil624@gmail.com",
    phone: "+91 91821 35598",
    phoneHref: "tel:+919182135598",
    web3formsAccessKey: "",
    availability: "Open to Full-Stack Developer Roles, Internships & Collabs",
  },

  navLinks: [
    { label: "HOME", href: "#home" },
    { label: "ABOUT", href: "#about" },
    { label: "WORK", href: "#work" },
    { label: "SKILLS", href: "#skills" },
    { label: "RÉSUMÉ", href: "#resume" },
    { label: "CONTACT", href: "#contact" },
  ],

  socials: [
    {
      name: "GitHub",
      href: "https://github.com/jatothakhil624-hub",
      icon: "github",
      handle: "jatothakhil624-hub",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/jatoth-akhil-466734440?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      icon: "linkedin",
      handle: "Jatoth Akhil",
    },
    {
      name: "Mail",
      href: "mailto:jatothakhil624@gmail.com",
      icon: "mail",
      handle: "jatothakhil624@gmail.com",
    },
  ],

  about: {
    heading: "Engineering Scalable Web Apps & High-Craft Products",
    paragraphs: [
      "I'm a Full-Stack Developer driven by a single focus: turning ambitious ideas into fast, resilient web software that solves real-world problems.",
      "From responsive React and Next.js interfaces to scalable Node.js, TypeScript, and SQL backends, I love owning the entire product stack end-to-end.",
      "As a tech enthusiast, I constantly explore modern web architectures, developer tooling, cloud deployment workflows, and clean UI engineering.",
    ],
    stats: [
      { value: "15+", label: "Shipped Web Apps & Projects" },
      { value: "20+", label: "REST & GraphQL APIs Built" },
      { value: "6+", label: "Hackathon Wins & Finals" },
      { value: "3+", label: "Years Building Full-Stack" },
    ],
    pillars: [
      {
        title: "Web Developer",
        description:
          "Crafting responsive, accessible, pixel-sharp interfaces with modern React, Tailwind CSS, and TypeScript.",
      },
      {
        title: "Tech Enthusiast",
        description:
          "Relentlessly exploring modern web runtimes, cloud architecture, performance optimization, and developer tooling.",
      },
      {
        title: "Full-Stack Developer",
        description:
          "Architecting end-to-end applications across frontend UI, backend APIs, database schemas, and production deployments.",
      },
    ],
  },

  projects: [
    {
      id: "taskflow-manager",
      code: "01",
      category: "Full-Stack",
      previewType: "kanban",
      urlLabel: "taskflow.app",
      title: "TaskFlow Workspace",
      description:
        "Collaborative sprint and task organizer featuring JWT authentication, role-based access, priority filtering, and RESTful CRUD APIs backed by MongoDB.",
      highlights: ["JWT Auth & Roles", "REST CRUD APIs", "Priority Filters", "Live Status Sync"],
      tech: ["React", "Node.js", "Express", "MongoDB"],
      githubUrl: "https://github.com/jatothakhil624-hub",
    },
    {
      id: "cartcraft-store",
      code: "02",
      category: "Web App",
      previewType: "store",
      urlLabel: "cartcraft.store",
      title: "CartCraft Storefront",
      description:
        "Modern e-commerce web application with dynamic category filtering, variant selection, persistent shopping cart, and a streamlined checkout workflow.",
      highlights: ["Dynamic Search", "Cart Persistence", "Order Summary", "Responsive UI"],
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
      githubUrl: "https://github.com/jatothakhil624-hub",
    },
    {
      id: "spendwise-tracker",
      code: "03",
      category: "Full-Stack",
      previewType: "analytics",
      urlLabel: "spendwise.io",
      title: "SpendWise Tracker",
      description:
        "Personal finance and monthly budget platform enabling transaction logging, category budget alerts, visual spending analytics, and CSV report exports.",
      highlights: ["Budget Alerts", "Category Charts", "CSV Export", "Secure API"],
      tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
      githubUrl: "https://github.com/jatothakhil624-hub",
    },
  ],

  skills: [
    {
      group: "Full-Stack Technologies",
      items: [
        { id: "html5", name: "HTML5" },
        { id: "css3", name: "CSS3" },
        { id: "javascript", name: "JavaScript" },
        { id: "typescript", name: "TypeScript" },
        { id: "tailwind", name: "Tailwind CSS" },
        { id: "react", name: "React.js" },
        { id: "nextjs", name: "Next.js" },
        { id: "redux", name: "Redux" },
        { id: "nodejs", name: "Node.js" },
        { id: "express", name: "Express.js" },
        { id: "rest", name: "REST APIs" },
        { id: "graphql", name: "GraphQL" },
        { id: "postgresql", name: "PostgreSQL" },
        { id: "mongodb", name: "MongoDB" },
        { id: "mysql", name: "MySQL" },
      ],
    },
    {
      group: "Tools & Platforms",
      items: [
        { id: "vscode", name: "VS Code" },
        { id: "git", name: "Git" },
        { id: "github", name: "GitHub" },
        { id: "postman", name: "Postman" },
        { id: "docker", name: "Docker" },
        { id: "vercel", name: "Vercel" },
        { id: "aws", name: "AWS" },
        { id: "figma", name: "Figma" },
        { id: "vite", name: "Vite" },
        { id: "prisma", name: "Prisma" },
      ],
    },
  ],

  resume: {
    experience: [
      {
        role: "Full-Stack Developer Intern",
        org: "Tech Innovation Studio (Sample)",
        period: "2025 — Present",
        location: "Hyderabad, India",
        highlights: [
          "Architected and shipped full-stack web features across React, TypeScript, Node.js, and PostgreSQL.",
          "Reduced dashboard load times by 40% via SQL query optimization and React component refactoring.",
        ],
      },
      {
        role: "Freelance Web Developer",
        org: "Independent Projects",
        period: "2024 — 2025",
        location: "Remote",
        highlights: [
          "Designed and deployed responsive portfolio, SaaS landing pages, and custom admin dashboards.",
          "Integrated authentication, payment webhooks, and automated CI/CD deployments on Vercel and Docker.",
        ],
      },
      {
        role: "Campus Tech Lead & Organizer",
        org: "Campus Developer Community",
        period: "2024 — Present",
        location: "Hyderabad, India",
        highlights: [
          "Hosted hands-on workshops on Git, React, Node.js, and Full-Stack Web Development.",
          "Mentored peers in building hackathon web prototypes and shipping clean open-source PRs.",
        ],
      },
    ],
    education: [
      {
        degree: "B.Tech — Computer Science & Engineering",
        institution: "Malla Reddy Engineering College",
        period: "2024 — Present",
        details:
          "Currently pursuing CSE with a focus on Full-Stack Development—building modern web applications, REST APIs, and database-driven products.",
        tags: [
          { label: "Hyderabad, Telangana", tone: "violet" },
          { label: "CSE — 2024–2028", tone: "emerald" },
          { label: "Active Builder", tone: "rose" },
        ],
      },
      {
        degree: "Intermediate — MPC (Maths, Physics, Chemistry)",
        institution: "Sri Sai Junior College",
        period: "2022 — 2024",
        details:
          "Completed senior secondary studies in Mathematics, Physics, and Chemistry with strong analytical and quantitative foundations.",
        tags: [
          { label: "Hanamkonda, Telangana", tone: "violet" },
          { label: "MPC Stream", tone: "emerald" },
          { label: "Percentage: 88.8%", tone: "rose" },
        ],
      },
      {
        degree: "Board of Secondary Education (Class X — SSC)",
        institution: "TTWRIES",
        period: "2021 — 2022",
        details:
          "Completed secondary schooling with a strong foundation in Mathematics, Science, and Computer fundamentals.",
        tags: [
          { label: "Warangal, Telangana", tone: "violet" },
          { label: "SSC", tone: "emerald" },
          { label: "Completed", tone: "rose" },
        ],
      },
    ],
    achievements: [
      "Winner / Top Finalist across multiple national & campus hackathons.",
      "Active open-source contributor and web development workshop speaker.",
      "Built and deployed 15+ full-stack web applications end-to-end.",
    ],
  },
};
