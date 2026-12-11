import resumePdf from "./Vivek_Kumar_Resume.pdf";

export const profile = {
  name: "Vivek Kumar",
  role: "Senior Frontend Engineer",
  tagline: "React, TypeScript, Next.js · GenAI / RAG",
  experienceYears: "6+ Years",
  location: "Gurugram, India",
  availability: "Open to remote & senior frontend roles",
  email: "vk9633698@gmail.com",
  phone: "+91 7739346305",
  github: "https://github.com/sinha97",
  githubHandle: "sinha97",
  linkedin: "https://www.linkedin.com/in/vivek-kumar-sinha97/",
  linkedinHandle: "linkedin.com/in/vivek-kumar-sinha97",
  leetcode: "https://leetcode.com/u/vk9633698/",
  resumePdf,
  summary:
    "Senior Frontend Engineer with 6+ years of experience building production web applications across fintech, SaaS, and enterprise environments. Strong in React, TypeScript, Next.js, frontend architecture, performance, accessibility, and automated testing. Hands-on project experience building LLM-powered applications with retrieval-augmented generation (RAG), embeddings, vector search, and structured model outputs using Python and FastAPI.",
  impactStats: [
    { value: "6+ yrs", label: "Production Engineering", detail: "Fintech, SaaS & Fortune 500" },
    { value: "40x", label: "Faster Page Loads", detail: "Webpack analysis & code splitting" },
    { value: "80%", label: "Fewer Type Errors", detail: "20,000+ LOC JS → TS migration" },
    { value: "95%", label: "Automated Coverage", detail: "WCAG 2.1 AA compliant delivery" },
  ],
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const highlightProjects = [
  {
    title: "PDF Question Answering with RAG",
    category: "ai",
    badge: "Personal Project · GenAI / RAG",
    desc: "Context-grounded PDF ingestion and question-answering prototype returning answers with page references using vector similarity search.",
    highlights: [
      "Built a PDF ingestion and retrieval pipeline using PyPDFLoader and recursive text chunking; generated text-embedding-3-large embeddings stored in Qdrant.",
      "Implemented context-grounded question answering with retrieved passages and page metadata via an OpenAI chat model.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "OpenAI API", "Qdrant"],
    repo: "https://github.com/sinha97",
    demo: "",
  },
  {
    title: "Vakeel Contract Analysis",
    category: "ai",
    badge: "Personal Project · Structured LLM",
    desc: "Automated legal contract-analysis application extracting clauses, risk flags, risk levels, and structured recommendations from PDF/TXT files.",
    highlights: [
      "Built a contract-analysis workflow supporting PDF/TXT upload and text extraction with contract records and analysis results persisted in MongoDB.",
      "Integrated Gemini API for structured summaries, clause explanations, risk flags, risk levels, and recommendations modeled with Pydantic schemas.",
    ],
    stack: ["Python", "FastAPI", "Gemini API", "MongoDB", "PyPDF2", "Pydantic"],
    repo: "https://github.com/sinha97",
    demo: "",
  },
  {
    title: "ChatGPT Clone",
    category: "frontend",
    badge: "Full-Stack AI UI",
    desc: "Conversational AI interface featuring user authentication, streaming LLM responses, and persistent chat history storage.",
    highlights: [
      "Implemented real-time streaming response rendering and persistent multi-session history backed by Firebase.",
    ],
    stack: ["Next.js", "OpenAI API", "Firebase", "Tailwind CSS"],
    repo: "https://github.com/sinha97/chatgpt-clone",
    demo: "https://mychatgpt-gules.vercel.app/",
  },
  {
    title: "DevConnector",
    category: "frontend",
    badge: "Full-Stack Social App",
    desc: "Developer community platform featuring authentication, customizable engineering profiles, GitHub repository sync, and interactive feeds.",
    highlights: [
      "Built full-stack REST APIs and Redux-managed client state for developer profiles, posts, and GitHub integration.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Redux"],
    repo: "https://github.com/sinha97/DevConnector",
    demo: "",
  },
  {
    title: "Twitter Clone",
    category: "frontend",
    badge: "Real-Time Web App",
    desc: "Real-time microblogging application supporting live timeline updates, user authentication, posts, and social interactions.",
    highlights: [
      "Integrated Socket.io for live feed updates and real-time notifications alongside MongoDB persistence.",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Socket.io", "Pug"],
    repo: "https://github.com/sinha97/twitter-clone",
    demo: "",
  },
  {
    title: "Shopping Cart & Checkout",
    category: "frontend",
    badge: "E-Commerce",
    desc: "End-to-end e-commerce storefront with product catalog APIs, authentication, cart state management, and Stripe payment checkout.",
    highlights: [
      "Built persistent cart workflows and secure server-side Stripe payment intent processing.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    repo: "https://github.com/sinha97/myShoppingCart",
    demo: "",
  },
];

export const experiences = [
  {
    role: "Senior Frontend Engineer",
    company: "Accenture",
    clientContext: "Fortune 500 media client",
    period: "March 2026 – Present",
    location: "Gurugram, India",
    metrics: ["95% Test Coverage", "50% Fewer Release Deps", "70% Less Review Rework", "WCAG 2.1 AA"],
    stack: ["React", "Next.js", "TypeScript", "Module Federation", "Redux", "REST", "WCAG 2.1 AA"],
    highlights: [
      "Delivered enterprise React and Next.js features across multiple products, meeting WCAG 2.1 AA requirements and achieving 95% automated test coverage.",
      "Implemented a Module Federation micro-frontend architecture across three teams and applications, reducing cross-team release dependencies by 50%.",
      "Established TypeScript standards and reusable component patterns; mentored five junior engineers and reduced review rework by 70%.",
      "Served as frontend subject matter expert, resolving 40 production issues involving React, Redux, and REST integrations.",
      "Coordinated technical delivery and decisions across three teams in an Agile environment.",
    ],
  },
  {
    role: "Senior Frontend Engineer",
    company: "Satin CreditCare Network",
    period: "August 2024 – February 2026",
    location: "Gurugram, India",
    metrics: ["40x Faster Load", "60% Less Over-fetching", "8,000 LOC Removed", "12,000+ Records"],
    stack: ["React", "TypeScript", "Redux Toolkit", "TanStack Query", "React Native", "Webpack", "Playwright", "Jest"],
    highlights: [
      "Diagnosed bundle bloat with Webpack analysis and applied code splitting, lazy loading, and memoization, improving page-load time by 40x across core financial-servicing modules.",
      "Built a real-time analytics dashboard using Redux Toolkit for UI state and TanStack Query for server-state caching and optimistic updates, reducing API over-fetching by 60% and supporting responsive use on 2G networks.",
      "Built a shared UI component library adopted by four product squads, shortening feature-release cycles by 25–30% and removing 8,000 lines of duplicated code.",
      "Rebuilt a 12-step legacy onboarding flow as a validation-driven React wizard, reducing completion time by 50% and support tickets by 70%.",
      "Built a statutory gratuity-calculation module for 12,000+ employee records with automated payout workflows, reducing HR processing time by 65%.",
      "Delivered WCAG 2.1 AA accessibility across 15+ core modules and achieved 78% test coverage using Jest, React Testing Library, and Playwright.",
      "Shipped React Native modules with dynamic theming and internationalization across three languages and six device form factors.",
      "Designed an event-driven system for NBFC training workflows, improving coordination across distributed customer-success teams.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Kai-T",
    period: "April 2023 – July 2024",
    location: "Gurugram, India",
    metrics: ["70% Less Contention", "20,000+ LOC TS Migration", "Lighthouse 90+", "3+ Days → <2 Hrs CI/CD"],
    stack: ["React", "TypeScript", "Module Federation", "Lighthouse", "React DevTools", "GitLab CI/CD"],
    highlights: [
      "Designed a Module Federation micro-frontend framework that enabled three teams to deploy in parallel, reducing release contention by 70% and time to production from days to hours.",
      "Led a 20,000+ line JavaScript-to-TypeScript migration, reducing runtime type errors by 80% and new-engineer onboarding time from two weeks to four days.",
      "Profiled bottlenecks using Lighthouse and React DevTools and applied code splitting and memoization, improving Lighthouse scores from the mid-60s to 90+ across three product areas.",
      "Built GitLab CI/CD pipelines with automated test gates, reducing release turnaround from 3+ days to under two hours and eliminating manual deployment errors.",
      "Created shared utility and component libraries used by two product teams; led code reviews that saved 4–6 engineering hours per sprint.",
    ],
  },
  {
    role: "Associate Software Developer",
    company: "OpenSense Labs",
    period: "July 2021 – January 2023",
    location: "New Delhi, India",
    metrics: ["60% Faster Campaigns", "3-Day Bottleneck Removed", "50% Faster Insights", "35% Less Duplication"],
    stack: ["React", "JavaScript (ES6+)", "Monaco Editor", "Recharts", "Chart.js", "Sandboxed Iframes"],
    highlights: [
      "Built a zero-dependency JavaScript module that rendered target websites in a sandboxed iframe with real-time DOM injection and an embedded Monaco Editor, reducing campaign turnaround by 60%.",
      "Delivered a React drag-and-drop page builder that enabled content teams to publish without engineering support, removing a three-day developer bottleneck per content cycle.",
      "Built six configurable analytics dashboards using Recharts and Chart.js, adopted by three business units and reducing analyst-to-insight time by 50%.",
      "Refactored fragmented UI into reusable component layers, reducing code duplication by 35%; mentored two junior developers who were promoted to mid-level within 12 months.",
    ],
  },
  {
    role: "Software Developer / Frontend Developer",
    company: "Arnowa Pvt Ltd and Beeu Tech",
    period: "April 2020 – March 2021",
    location: "New Delhi & Kolkata, India",
    metrics: ["8,000 LOC → 14 Modules", "Zero Re-render Loops"],
    stack: ["React", "JavaScript", "Data Visualization", "Performance Profiling"],
    highlights: [
      "Built responsive fintech user-interface flows and chart-heavy React dashboards; resolved memory leaks and re-render loops in four dashboard components.",
      "Decomposed an 8,000-line monolithic UI into 14 feature-scoped components.",
    ],
  },
];

export const skillCategories = [
  {
    category: "Languages & Frontend",
    summary: "Production UI engineering across SSR, SSG, mobile, and modern CSS.",
    items: ["TypeScript", "JavaScript (ES6+)", "SQL", "React", "Next.js (SSR, SSG, App Router)", "React Native", "HTML", "CSS"],
  },
  {
    category: "Architecture & State",
    summary: "Scalable multi-team boundaries, shared systems, and predictable state.",
    items: ["Micro-frontends", "Webpack Module Federation", "Redux Toolkit", "RTK Query", "TanStack Query", "Context API", "Design Systems", "Component Libraries"],
  },
  {
    category: "Performance & Delivery",
    summary: "Core Web Vitals tuning, bundle engineering, and automated quality gates.",
    items: ["Core Web Vitals", "Lighthouse", "Webpack", "Vite", "Code Splitting", "Lazy Loading", "Memoization", "Tree Shaking", "Bundle Analysis"],
  },
  {
    category: "Testing & CI/CD",
    summary: "High-confidence automated testing and fast release pipelines.",
    items: ["Jest", "React Testing Library", "Playwright", "TDD", "GitLab CI/CD", "Code Review"],
  },
  {
    category: "AI / LLM & RAG Systems",
    summary: "Context-grounded retrieval, embeddings, and structured model outputs.",
    items: ["Generative AI", "LLM API Integration", "RAG", "Prompt Engineering", "Text Embeddings", "Vector Similarity Search", "Structured Outputs", "OpenAI API", "Gemini API", "LangChain", "Qdrant", "Python", "FastAPI"],
  },
  {
    category: "APIs, Data & Accessibility",
    summary: "Accessible interfaces (WCAG 2.1 AA) backed by resilient data layers.",
    items: ["WCAG 2.1 AA", "ARIA", "Keyboard Navigation", "Focus Management", "Screen Reader Testing", "i18n", "REST", "GraphQL", "Apollo Client", "WebSockets", "MongoDB", "Redis", "Docker Compose", "Adobe Experience Manager", "Agile/Scrum", "Git", "Postman"],
  },
];

export const education = {
  degree: "Bachelor of Engineering in Computer Science",
  institution: "Panjab University",
  location: "Chandigarh, India",
  period: "2015 – 2019",
};
