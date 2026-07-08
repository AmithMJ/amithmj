import { Project, Experience, Skill } from "./types";

export const PROJECTS_DATA: Project[] = [
  {
    id: "rcm-platform",
    title: "Revenue Cycle Management (RCM) Platform",
    category: "Full Stack",
    description: "Enterprise billing, claims, and reporting platform for hospitals across the UAE.",
    detailedDescription: "Designed and implemented critical modules for a multi-hospital RCM platform. Handled healthcare compliance, micro frontend scaling, automated claiming, and relational data structures under strict operational SLAs.",
    technologies: ["React.js", "Micro Frontend Architecture", "Python", "FastAPI", "MySQL", "n8n"],
    metrics: "Reduced manual claims handling by 40%",
    highlights: [
      "Built reactive billing and Claims modules using independent Micro Frontend architectures.",
      "Integrated secure FastAPI endpoints handling thousands of claims daily.",
      "Modeled relational database structures in MySQL optimized for real-time compliance reporting dashboards."
    ],
    color: "from-blue-500 to-indigo-600"
  },
  {
    id: "marketing-automation",
    title: "AI-Powered Digital Marketing Suite",
    category: "AI & Automation",
    description: "Fully automated AI agent orchestration platform for topic discovery, content creation, and publishing.",
    detailedDescription: "Built a robust marketing suite orchestrating LLMs, SEO metrics, image generators, and automation triggers. Combines frontend interfaces with autonomous agent loops to scale client marketing pipelines.",
    technologies: ["React.js", "TypeScript", "Python", "Flowise AI", "n8n", "LLM APIs"],
    metrics: "Reduced content cycle times by 85%",
    highlights: [
      "Developed a custom React control panel displaying live agent output and topic pipelines.",
      "Engineered Python REST endpoints translating complex Flowise orchestration routines.",
      "Integrated autonomous publish queues pushing optimized content to Facebook & LinkedIn."
    ],
    color: "from-purple-500 to-pink-600"
  },
  {
    id: "ocr-extraction",
    title: "OCR Intelligent Data Extraction System",
    category: "AI & Automation",
    description: "Real-time scanned document and image parser with validation interfaces.",
    detailedDescription: "Created an intelligent text parsing environment for scanned bills, IDs, and financial records. Overcame scanner distortions and OCR inaccuracies via a real-time validation playground.",
    technologies: ["React.js", "JavaScript", "OCR APIs", "RESTful Design", "Node.js"],
    metrics: "Achieved 95% validation speedup",
    highlights: [
      "Developed interactive image crop, preview, and character comparison grids in React.",
      "Integrated OCR webhooks processing multipage scanned PDF attachments efficiently.",
      "Minimized manual data entry by storing corrected text templates in schema-mapped JSON objects."
    ],
    color: "from-emerald-500 to-cyan-500"
  },
  {
    id: "browser-extension",
    title: "Cross-Browser Extension Suite",
    category: "Extension",
    description: "Chrome and Firefox extension automating background scripts and content injections.",
    detailedDescription: "Built utility browser additions injecting custom micro-tools directly into target portals. Optimizes high-repetition user scripts in external dashboards.",
    technologies: ["JavaScript", "Chrome Extensions API", "RESTful APIs", "Background Workers"],
    metrics: "Saves users 12+ hours weekly",
    highlights: [
      "Wrote responsive content scripts communicating securely with local servers.",
      "Engineered high-performance state syncing between browser local storage and cloud APIs.",
      "Passed strict Firefox and Chrome security audits for active tab manipulation."
    ],
    color: "from-amber-500 to-orange-600"
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: "spotcheck-global",
    role: "Software Engineer",
    company: "Spotcheck Global",
    location: "Coimbatore, India (and UAE Client Projects)",
    period: "July 2023 - Present",
    highlights: [
      "Contributed key components to an enterprise Revenue Cycle Management (RCM) platform serving hospitals in UAE.",
      "Designed and executed front-end architectures using Micro Frontend paradigms to coordinate feature deploys across teams.",
      "Automated complex document routing, claimant status alerts, and webhook integrations with n8n workflow systems.",
      "Developed microservices with FastAPI providing clean, performant API integrations with a React client."
    ],
    projects: ["Revenue Cycle Management (RCM) System", "OCR Data Extraction System", "AI-Powered Marketing Automation", "ADQCC OutSystems App"],
    skillsInvolved: ["React.js", "Python", "FastAPI", "n8n", "MySQL", "Micro Frontends", "Flowise AI", "TypeScript"]
  }
];

export const SKILLS_DATA: Skill[] = [
  // Frontend
  { name: "React.js", category: "Frontend", level: 92, icon: "React", description: "Reusable components, custom hooks, micro frontend routing, context state." },
  { name: "TypeScript", category: "Frontend", level: 88, icon: "TypeScript", description: "Typed states, generic functions, interface scaling, type guards." },
  { name: "JavaScript", category: "Frontend", level: 94, icon: "JavaScript", description: "ES6+, DOM actions, async promises, custom event architecture." },
  { name: "Tailwind CSS", category: "Frontend", level: 90, icon: "Wind", description: "Fluid grid/flex layouts, visual glass effects, dark/light theme properties." },
  { name: "Redux", category: "Frontend", level: 80, icon: "Layers", description: "Slices, store configurations, action-thunk middleware cycles." },
  
  // Backend
  { name: "Python", category: "Backend", level: 90, icon: "FileText", description: "Data structures, OOP architecture, file manipulation, scripting." },
  { name: "FastAPI", category: "Backend", level: 86, icon: "Zap", description: "Typed microservices, request validations, automatic OpenAPI generation." },
  { name: "MySQL", category: "Backend", level: 85, icon: "Database", description: "Relational data structures, joint query tuning, indexes, modeling." },
  { name: "MongoDB", category: "Backend", level: 78, icon: "Server", description: "Document schemas, JSON queries, aggregation frameworks." },
  { name: "Node.js", category: "Backend", level: 80, icon: "Cpu", description: "Express servers, API proxy routes, fs/path file workflows." },
  
  // AI & Productivity
  { name: "Generative AI", category: "AI & Productivity", level: 92, icon: "Sparkles", description: "LLM integration, Prompt engineering, structural system prompts." },
  { name: "Flowise AI", category: "AI & Productivity", level: 88, icon: "Workflow", description: "Visual LLM chains, agent routers, memory attachments." },
  { name: "ChatGPT/Claude", category: "AI & Productivity", level: 95, icon: "Bot", description: "AI-assisted debugging, rapid prototyping, structural code reviews." },
  { name: "GitHub Copilot", category: "AI & Productivity", level: 94, icon: "Github", description: "Inline suggestions, contextual writing, automated unit testing." },

  // Automation & Integration
  { name: "n8n Workflows", category: "Automation & Integration", level: 90, icon: "GitFork", description: "Visual task routines, webhook loops, credentials management." },
  { name: "REST APIs", category: "Automation & Integration", level: 92, icon: "Link2", description: "Request formats, status patterns, query filters, authorization headers." },
  
  // Tools & Practices
  { name: "Git & Version Control", category: "Tools & Practices", level: 88, icon: "GitMerge", description: "Branching strategies, conflict solutions, pull request workflows." },
  { name: "Agile/Scrum", category: "Tools & Practices", level: 85, icon: "Clock", description: "Sprints, standups, collaborative feature sizing, backlogs." }
];

export const EDUCATION_DATA = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Nehru Arts and Science College",
    location: "Tamil Nadu, India",
    period: "Aug 2020 - Apr 2023",
    details: "Focus on application design, database structures, web programming, and core software engineering."
  },
  {
    degree: "Higher Secondary Education (Science Stream)",
    school: "Kerala State Board",
    location: "Kerala, India",
    period: "Aug 2018 - Apr 2020",
    details: "Majored in Physics, Chemistry, Mathematics, and Computer Science."
  }
];

export const CERTIFICATIONS = [
  "Python – Data Science Certification",
  "Joget DX8 – Beginner Level",
  "Outsystems Reactive Web Developer Certification",
  "Complete Web Designing & Web Development Bootcamp"
];
