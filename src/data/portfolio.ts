export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  summary: string;
  problemSolved: string;
  highlights: string[];
  tech: string[];
  liveUrl: string;
  liveDisplay: string;
  githubUrl: string;
  githubDisplay: string;
  screenshot: string;
  screenshotAlt: string;
  gallery?: { label: string; src: string; alt: string }[];
  category: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  boardOrDetails: string;
  period: string;
  score: string;
  highlight?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year?: string;
  focus: string;
  imageUrl: string;
  imageAlt: string;
  verifyUrl: string;
}

export interface AchievementItem {
  title: string;
  subtitle: string;
  description: string;
  metric: string;
}

export const PROFILE = {
  name: "Sanjida Khatun",
  initials: "SK",
  role: "Full-Stack Developer",
  stackTagline: "MERN & Next.js",
  availability: "Open to SDE & Full-Stack Internships / Entry-Level Roles",
  location: "Paschim Medinipur, West Bengal, India",
  fullAddress: "Puyan, Paschim Medinipur, West Bengal - 721443",
  email: "khatunsanjida063@gmail.com",
  phone: "9800852492",
  phoneHref: "tel:+919800852492",
  linkedinUrl: "https://www.linkedin.com/in/sanjida-khatun-2ba6a3355",
  linkedinDisplay: "linkedin.com/in/sanjida-khatun-2ba6a3355",
  githubUrl: "https://github.com/sanjidak26",
  githubDisplay: "github.com/sanjidak26",
  resumeUrl: "/Sanjida_Khatun_Resume.pdf",
  resumeFileName: "Sanjida_Khatun_Resume.pdf",
  profileImage: "/images/sanjida-profile.jpg",
  heroHeadline:
    "Engineering reliable full-stack web apps—from database schemas to AI-powered insights.",
  heroSubheadline:
    "B.Tech Computer Science & Engineering graduate from Narula Institute of Technology (June 2026, 8.45 SGPA) specializing in Next.js, the MERN stack, role-based authentication, and Gemini AI integrations. Backed by 200+ DSA problems solved and production deployments on Vercel.",
  quickMetrics: [
    { label: "B.Tech CSE SGPA", value: "8.45", detail: "Up to 8th Semester" },
    { label: "DSA Problems", value: "200+", detail: "LeetCode, HackerRank, GFG" },
    { label: "HackerRank SQL", value: "5-Star", detail: "Gold Badge Earned" },
    { label: "Live Full-Stack Apps", value: "2", detail: "Deployed on Vercel" },
  ],
  aboutNarrative: [
    "I'm a B.Tech CSE graduate from Narula Institute of Technology (June 2026, 8.45 SGPA) focused on shipping production-ready applications with Next.js and the MERN stack. Combining strong DSA and SQL fundamentals with hands-on full-stack experience, I turn ideas into clean, reliable software.",
  ],
  engineeringPillars: [
    {
      title: "Full-Stack Development",
      description:
        "End-to-end web apps built with Next.js, React, Node.js, Express.js, and MongoDB.",
    },
    {
      title: "Security",
      description:
        "Role-based access control, NextAuth.js workflows, JWT auth, and bcrypt hashing.",
    },
    {
      title: "AI & Analytics",
      description:
        "Gemini AI integrations and Recharts dashboards turning data into actionable insights.",
    },
    {
      title: "CS Fundamentals",
      description:
        "Grounded in OOP, DBMS, 5-Star Gold SQL, and 200+ solved DSA problems.",
    },
  ],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Bengali", level: "Native" },
    { name: "Hindi", level: "Proficient" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "stockeasy",
    title: "StockEasy",
    subtitle: "Pharmacy Stock Management System",
    period: "Jan 2026 – Jun 2026",
    role: "Sole Full-Stack Developer",
    category: "Next.js SaaS • Inventory & Billing",
    summary:
      "Full-stack pharmacy platform automating batch tracking, FEFO billing, and real-time expiry monitoring.",
    problemSolved:
      "Prevents revenue loss from expired stock by automatically prioritizing the oldest medicine batches first.",
    highlights: [
      "Automated FEFO billing with batch-level low-stock and expiry alerts.",
      "Role-based NextAuth.js access control with admin pharmacy verification.",
      "Interactive Recharts sales analytics paired with AI inventory insights.",
    ],
    tech: [
      "Next.js",
      "React",
      "MongoDB",
      "NextAuth.js",
      "Recharts",
      "Lucide React",
    ],
    liveUrl: "https://stock-ten-tan.vercel.app",
    liveDisplay: "stock-ten-tan.vercel.app",
    githubUrl: "https://github.com/sanjidak26/stock",
    githubDisplay: "github.com/sanjidak26/stock",
    screenshot: "/projects/stockeasy.png",
    screenshotAlt:
      "Live landing interface of StockEasy showing FEFO-powered pharmacy stock management features and workflow",
    gallery: [
      {
        label: "Landing View",
        src: "/projects/stockeasy.png",
        alt: "Live landing interface of StockEasy showing FEFO-powered pharmacy stock management",
      },
      {
        label: "FEFO Workflow",
        src: "/projects/stockeasy-features.png",
        alt: "StockEasy comparison of manual pharmacy stock issues versus automated FEFO billing solution",
      },
    ],
  },
  {
    id: "smart-expense-tracker",
    title: "Smart Expense Tracker",
    subtitle: "Personal Finance Platform with Data Analytics & Gemini AI",
    period: "Feb 2026 – Aug 2026",
    role: "Full-Stack MERN Developer",
    category: "MERN Stack • FinTech & AI Analytics",
    summary:
      "Full-stack personal finance app pairing budget tracking and visual analytics with Gemini AI insights.",
    problemSolved:
      "Turns raw daily expense logs into clear spending trends and actionable budget guidance.",
    highlights: [
      "End-to-end transaction tracking with search, category filters, and CSV export.",
      "Gemini AI assistant generating personalized spending summaries and saving tips.",
      "JWT and bcrypt security with interactive Recharts budget visualizations.",
    ],
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
      "Gemini AI",
      "Recharts",
    ],
    liveUrl: "https://smart-expense-tracker-nine-peach.vercel.app",
    liveDisplay: "smart-expense-tracker-nine-peach.vercel.app",
    githubUrl: "https://github.com/sanjidak26/smart-expense-tracker",
    githubDisplay: "github.com/sanjidak26/smart-expense-tracker",
    screenshot: "/projects/expense-tracker.png",
    screenshotAlt:
      "Live authentication interface of Smart Expense Tracker personal finance platform",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    description: "Core programming, querying, and web markup languages",
    items: ["Java", "Python", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    id: "frameworks",
    label: "Frameworks & Libraries",
    description: "Modern full-stack React, SSR, REST API, and styling tools",
    items: ["React.js", "Next.js", "Node.js", "Express.js", "Tailwind CSS"],
  },
  {
    id: "databases",
    label: "Databases & Tools",
    description: "Data modeling, version control, and cloud deployment",
    items: ["MongoDB", "Mongoose", "DBMS", "Git", "GitHub", "Vercel"],
  },
  {
    id: "auth-ai",
    label: "Auth & APIs",
    description: "Secure session/token workflows and generative AI integration",
    items: ["NextAuth.js", "JWT", "Gemini AI (API integration)"],
  },
  {
    id: "core-cs",
    label: "Core CS",
    description: "Foundational engineering and algorithmic problem-solving",
    items: ["Data Structures & Algorithms", "Object-Oriented Programming (OOP)"],
  },
];

export const KEY_STRENGTHS = [
  "Problem-Solving",
  "Self-Motivated",
  "Quick Learner",
  "Strong Analytical Skills",
  "Presentation Skills",
  "Agile / Collaborative Development",
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Technology in Computer Science & Engineering",
    institution: "Narula Institute of Technology",
    boardOrDetails: "B.Tech Engineering Degree · Graduated June 2026",
    period: "Oct 2022 – Jun 2026",
    score: "SGPA: 8.45",
    highlight: "Up to 8th semester",
  },
  {
    degree: "Higher Secondary Examination (Class XII)",
    institution: "Garh Haripur G.N. High School",
    boardOrDetails: "WBCHSE",
    period: "Apr 2021 – Apr 2022",
    score: "87.8%",
  },
  {
    degree: "Secondary Examination (Class X)",
    institution: "Puyan P.L. Kanya Vidyapith High School",
    boardOrDetails: "WBBSE",
    period: "Jan 2019 – Mar 2020",
    score: "87%",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle University",
    year: "2026",
    focus: "Foundations of agentic AI workflows and enterprise AI concepts",
    imageUrl: "/certificates/oracle-agentic-ai.png",
    imageAlt: "Oracle University Agentic AI Certified Foundations Associate badge",
    verifyUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=D915BB2A090497837B1AD6529ACBE1482D30EC50C31CA74BA1473894131EBC2F",
  },
  {
    title: "Getting Started with Artificial Intelligence",
    issuer: "IBM SkillsBuild",
    focus: "Core AI principles, machine learning concepts, and real-world applications",
    imageUrl: "/certificates/ibm-ai-badge.png",
    imageAlt: "IBM SkillsBuild Getting Started with Artificial Intelligence Credly badge",
    verifyUrl:
      "https://www.credly.com/badges/de1e2193-053e-4ef6-871b-a2ee70424b97/public_url",
  },
  {
    title: "Interactive Programming in Python (Part 1)",
    issuer: "Coursera",
    focus: "Python fundamentals, event-driven logic, and structured programming",
    imageUrl: "/certificates/coursera-python.jpg",
    imageAlt: "Coursera Interactive Programming in Python Part 1 course certificate for Sanjida Khatun",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/verify/SDJKSG2VPL9N",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "5-Star Gold SQL Badge & 200+ Coding Problems",
    subtitle: "HackerRank · LeetCode · GeeksforGeeks",
    description:
      "Earned the 5-Star Gold Badge in SQL on HackerRank and solved 200+ algorithmic and data structure problems across HackerRank, LeetCode, and GeeksforGeeks.",
    metric: "5★ SQL · 200+ DSA",
  },
  {
    title: "Volunteer — BRAINGYM 2K23",
    subtitle: "Campus Event Coordination",
    description:
      "Assisted with event coordination, logistics, and participant support during BRAINGYM 2K23.",
    metric: "BRAINGYM 2K23",
  },
];
