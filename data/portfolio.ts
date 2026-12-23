/**
 * Everything the site says lives in this one file.
 * To make the portfolio yours, edit this file and swap the images in
 * /public/images and the PDFs in /public/files.
 */

export const profile = {
  name: "Karanjyoti Medhi",
  shortName: "Karan",
  role: "Full-stack & AI developer",
  location: "NIT Silchar, India",
  siteUrl: "https://portfolio-teal-phi-17.vercel.app",
  description:
    "Karanjyoti Medhi builds full-stack web apps, AI tools and data dashboards. Explore the work in a macOS-style portfolio.",
  greeting: "Hello!",
  taglines: [
    "I am Karan,",
    "This is my Portfolio.",
    "Happy coding!",
    "This portfolio is like macOS,",
    "Explore and have fun",
  ],
  photo: "/images/me.webp",
  email: "karancreation1254@gmail.com",
  phone: "+91 6001033234",
  github: "KTG084",
  about: [
    "Hey! I'm Karanjyoti 👋, a builder at heart who loves turning ideas into real, functional web applications.",
    "I work across the stack with TypeScript, Next.js, and Python—and I'm equally comfortable training ML models or debugging database queries at 2AM.",
    "My journey started in civil engineering, but I found my groove in code—building AI tools, hackathon projects, and platforms that solve real problems.",
    "When I'm not coding, you'll find me leading teams at hackathons, diving into generative AI papers, or convincing myself I definitely need that new gadget 😅",
  ],
};

export const socials = [
  { text: "GitHub", icon: "/icons/github.svg", bg: "#24292f", link: "https://github.com/KTG084" },
  {
    text: "LinkedIn",
    icon: "/icons/linkedin.svg",
    bg: "#0a66c2",
    link: "https://www.linkedin.com/in/karanjyoti-medhi-204822290/",
  },
  { text: "LeetCode", icon: "/icons/atom.svg", bg: "#b45309", link: "https://leetcode.com/u/KTG084/" },
  {
    text: "Instagram",
    icon: "/icons/instagram.svg",
    bg: "#c13584",
    link: "https://www.instagram.com/_karaaan___/",
  },
];

export const resumes = {
  resume: { title: "Resume.pdf", label: "Resume (SDE)", file: "/files/Resume_SDE.pdf" },
  resumeDA: { title: "Resume-Data-Analyst.pdf", label: "Resume (Data Analyst)", file: "/files/ResumeO.pdf" },
} as const;

export type ResumeKey = keyof typeof resumes;

export type Project = {
  slug: string;
  name: string;
  /** Decides which side of the desktop the folder sits on. */
  group: "dev" | "data";
  stack: string[];
  description: string[];
  links: { label: string; url: string }[];
  /** Leave out until you have a real screenshot. */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "ats",
    name: "Hybrid ATS Resume Reviewer",
    group: "dev",
    stack: ["Next.js", "FastAPI", "LangChain", "Gemini", "NeonDB", "Prisma"],
    description: [
      "Hybrid ATS Resume Reviewer is a smart tool that helps students optimize their resumes for on-campus placements.",
      "Instead of manually comparing with job descriptions, it uses AI to analyze keyword matches and provide personalized feedback.",
      "Think of it as a career coach that highlights strengths and suggests improvements—boosting your chances of landing interviews.",
      "Built with Next.js, FastAPI, and LangChain, it features peer-based rankings, regex keyword matching, and GenAI feedback via Gemini, with a scalable backend on NeonDB and Prisma.",
    ],
    links: [
      { label: "Live site", url: "https://mainer-opal.vercel.app/" },
      { label: "GitHub", url: "https://github.com/KTG084/Mainer" },
    ],
    image: "/images/ats.webp",
  },
  {
    slug: "upload",
    name: "Media Upload Platform",
    group: "dev",
    stack: ["Next.js 15", "ImageKit", "NextAuth", "Zod", "bcrypt"],
    description: [
      "Media Upload Platform is a full-stack application for seamless media sharing.",
      "Instead of waiting for large files to upload, it uses background processing to let users continue browsing.",
      "Think of it like Instagram's upload experience—fast, reliable, and user-friendly.",
      "Built with Next.js 15 and ImageKit, it handles files up to 1GB with instant background uploads, Zod validation, and secure bcrypt + NextAuth authentication.",
    ],
    links: [
      { label: "Live site", url: "https://authentication-nexr-js.vercel.app/" },
      { label: "GitHub", url: "https://github.com/KTG084/Authentication-NexrJS" },
    ],
    image: "/images/media-upload.webp",
  },
  {
    slug: "rag",
    name: "Multimodal RAG Chatbot",
    group: "dev",
    stack: ["FastAPI", "LangChain", "Pinecone", "Tesseract", "GPT-4o"],
    description: [
      "Multimodal RAG Chatbot System is an intelligent assistant that answers questions from uploaded PDFs and images.",
      "Instead of searching through documents manually, you simply ask questions and get accurate, context-aware answers.",
      "Think of it as a research assistant that reads and understands your documents.",
      "Built with FastAPI, LangChain, and Pinecone, it extracts text via OCR (Tesseract), creates embeddings, and uses GPT-4o for natural conversations with per-session history.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/KTG084/multimodalRAG" }],
    image: "/images/rag-chatbot.webp",
  },
  {
    slug: "leaderboard",
    name: "Gamified Leaderboard",
    group: "dev",
    stack: ["Next.js 15", "MongoDB", "Prisma"],
    description: [
      "Gamified Leaderboard Web App is a real-time ranking platform that engages users with points and leaderboards.",
      "Instead of static leaderboards, it offers live updates and competitive gamification.",
      "Think of it as a scoreboard for your community or event, keeping participants motivated.",
      "Built with Next.js 15 and MongoDB, it features optimized queries with Prisma, reducing load times by 35% and supporting 200+ concurrent users.",
    ],
    links: [{ label: "Live site", url: "https://3wproject.vercel.app/" }],
    image: "/images/leaderboard.webp",
  },
  {
    slug: "retail",
    name: "Retail Demand Analysis",
    group: "data",
    stack: ["Python", "Pandas", "Scikit-learn", "Power BI"],
    description: [
      "Retail Demand Analysis is a data-driven solution for predicting product demand during stockouts.",
      "Instead of relying on guesswork, it uses statistical and machine learning models to forecast demand with over 90% accuracy.",
      "Think of it as a smart inventory assistant that helps retailers minimize lost sales and optimize stock levels.",
      "Built with Python, Pandas, Scikit-learn, and Power BI, it analyzes out-of-stock patterns and provides actionable insights to reduce lost sales.",
    ],
    // TODO: add the repo link and a screenshot.
    links: [],
  },
  {
    slug: "warehouse",
    name: "Advanced SQL Data Warehouse",
    group: "data",
    stack: ["PostgreSQL", "ETL", "Star schema", "SQL"],
    description: [
      "Advanced SQL Data Warehouse is an enterprise-grade analytics platform built using PostgreSQL and modern ETL architecture.",
      "Designed a complete Bronze, Silver, and Gold layer data warehouse to transform raw ERP and CRM datasets into reliable business-ready insights.",
      "Implemented optimized Star Schema models with fact and dimension tables, enabling fast analytical queries and scalable reporting.",
      "Developed advanced SQL analytics including customer segmentation, cohort analysis, customer lifetime value, and product performance dashboards, reducing reporting complexity and improving query performance for large datasets.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/KTG084/SQL-Datawarehouse" }],
    image: "/images/sql-warehouse.webp",
  },
  {
    slug: "swiggy",
    name: "Swiggy Sales Analysis",
    group: "data",
    stack: ["Python", "PostgreSQL", "Power BI", "ETL"],
    description: [
      "Swiggy Sales Analysis is an end-to-end business intelligence project that transforms raw food delivery data into actionable business insights.",
      "Analyzed over 600,000 orders across 10 major Indian cities by building scalable ETL pipelines and integrating data into a PostgreSQL data warehouse.",
      "Performed advanced exploratory data analysis (EDA) using Python to identify customer behavior, ordering trends, revenue drivers, and regional performance.",
      "Designed a 7-page interactive Power BI dashboard with star schema modeling, enabling customer retention analysis, revenue optimization, city-wise performance tracking, and executive-level decision making.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/KTG084/Swiggy-Sales-Analysis" }],
    image: "/images/swiggy-dashboard.webp",
  },
  {
    slug: "credit-card",
    name: "Credit Card Transaction Analysis",
    group: "data",
    stack: ["Power BI", "SQL", "DAX", "Power Query"],
    description: [
      "Credit Card Transaction Analysis is an interactive business intelligence solution designed to uncover customer spending behavior and transaction trends.",
      "Built a scalable Power BI dashboard integrated with SQL datasets to analyze thousands of credit card transactions across customer demographics and card categories.",
      "Implemented advanced DAX measures and Power Query transformations to calculate real-time KPIs, revenue, transaction volume, customer acquisition, and spending insights.",
      "Developed drill-through dashboards with dynamic filtering, enabling detailed analysis of card-type performance, customer segments, monthly trends, and revenue optimization for business decision-making.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/KTG084/Credit-Card-Report" }],
    image: "/images/credit-card-dashboard.webp",
  },
  {
    slug: "blinkit",
    name: "Blinkit Grocery Sales Analysis",
    group: "data",
    stack: ["Excel", "Power Query", "Pivot Tables"],
    description: [
      "Blinkit Grocery Sales Analysis is an interactive business intelligence dashboard built entirely in Microsoft Excel.",
      "Developed a KPI-driven dashboard using Pivot Tables, Pivot Charts, Power Query, and dynamic slicers to analyze grocery sales performance across multiple outlets.",
      "Performed outlet-wise sales analysis, item category segmentation, fat-content distribution, and customer rating trends to uncover key business insights.",
      "Designed an executive-friendly dashboard that enables quick decision-making by tracking revenue, sales distribution, outlet performance, and product-level metrics through fully interactive visualizations.",
    ],
    links: [{ label: "GitHub", url: "https://github.com/KTG084/Blinkit-Grocery-Sales-Analysis" }],
    // TODO: add a screenshot (the old site reused the credit card dashboard here).
  },
];

export const skills = [
  { category: "Languages", items: ["Python", "JavaScript", "TypeScript", "SQL", "C++"] },
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Zustand"] },
  { category: "Backend", items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "NextAuth"] },
  { category: "Databases", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma ORM"] },
  { category: "Data Analytics", items: ["Power BI", "Excel", "DAX", "Power Query", "ETL", "Data Modeling"] },
  { category: "Machine Learning", items: ["Pandas", "NumPy", "Scikit-learn", "XGBoost", "LangChain"] },
  { category: "Tools", items: ["Git", "GitHub", "Docker", "Postman"] },
];

/** TODO: these still have no real articles behind them, so each opens the related code. */
export const posts = [
  {
    date: "Aug 8, 2025",
    title: "Building a Hybrid ATS Resume Reviewer with LangChain, FastAPI, and Gemini",
    image: "/images/blog1.webp",
    link: "https://github.com/KTG084/Mainer",
  },
  {
    date: "Sep 12, 2025",
    title: "Shipping a Course Marketplace: Razorpay, NextAuth, and Prisma in Production",
    image: "/images/blog2.webp",
    link: "https://github.com/KTG084/Paymenter-",
  },
  {
    date: "May 20, 2025",
    title: "Instagram-Style Instant Uploads: ImageKit + Next.js 15 for 1GB Files",
    image: "/images/blog3.webp",
    link: "https://github.com/KTG084/Authentication-NexrJS",
  },
];
