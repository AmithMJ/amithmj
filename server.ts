import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Initialize GoogleGenAI server-side with User-Agent telemetry
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: any = null;

if (apiKey) {
  aiClient = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// Middleware
app.use(express.json());

// API: Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", apiConfigured: !!apiKey });
});

// Resume Data for Context Injection
const RESUME_CONTEXT = `
Name: Amith MJ
Title: Software Developer | Python & React.js | Generative AI
Location: Kerala, India
Email: amithmj08@gmail.com
Phone: +91 8086693872
LinkedIn: https://linkedin.com/in/amith-mj
Portfolio: https://github.com/amith-mj (Simulated link or GitHub)

Professional Summary:
Software Developer with 2+ years of experience in designing and developing scalable web applications using React.js, JavaScript, Python, REST APIs, and SQL databases. Experienced in building healthcare and Revenue Cycle Management (RCM) applications, browser extensions, and AI-powered workflow automation solutions using n8n and Flowise. Proficient in developing reusable frontend components, integrating backend services, and optimizing application performance. Familiar with AI/LLM technologies, prompt engineering, and AI-assisted development tools such as ChatGPT, Claude, and GitHub Copilot.

Key Skills:
- Frontend: React.js, Micro Frontend Architecture, JavaScript, TypeScript, Redux, HTML5, CSS3, Tailwind CSS, Responsive Design, Figma, Interface Design, Bootstrap
- Backend: Python, FastAPI, Flask, Node.js, RESTful API Design, MySQL, MongoDB
- Automation & Integration: n8n Workflow Automation, Webhooks, API Integration
- Tools & DevOps: Git, CI/CD, Webpack, npm, Postman, Chrome DevTools
- AI & Productivity: Generative AI-Assisted Development, GitHub Copilot, ChatGPT, AI-Powered Code Optimization, Prompt Engineering
- Practices: Agile/Scrum, Data Structures & Algorithms, Performance Optimization, Code Review, Browser Extension Development (Chrome & Firefox)

Professional Experience:
1. Software Engineer at Spotcheck Global (Coimbatore, India) — July 2023 to Present
   - Revenue Cycle Management (RCM) System (Healthcare, UAE): Built RCM platform using Python, FastAPI, React.js (Micro Frontend architecture), and MySQL. Built workflow automations using n8n.
   - OCR Data Extraction System: Developed a web application using React.js and JavaScript that extracts text from images and scanned PDF documents, integrates OCR APIs, and provides an intuitive UI for correction and validation.
   - ADQCC (Abu Dhabi Quality and Conformity Council): Developed enterprise web applications using OutSystems low-code, React.js, Python (FastAPI), MySQL.
   - AI-Powered Digital Marketing Automation: Developed full-stack AI-powered marketing application using React.js, TypeScript, Python, Flowise AI, and n8n to automate content creation and social publishing. Designed Python REST APIs to integrate Flowise AI endpoints (topic discovery, prompt gen, SEO content, AI images) and automated workflows to post on Facebook and LinkedIn.

Education:
- Bachelor of Computer Applications (BCA) from Nehru Arts and Science College, Tamil Nadu (Aug 2020 - Apr 2023)
- Higher Secondary Education (Science Stream) from Kerala State Board (Aug 2018 - Apr 2020)

Certifications:
- Python - Data Science
- Joget DX8 - Beginner Level
- Outsystems Reactive Web Developer
- Complete Web Designing & Web Development Bootcamp
`;

// API: Chat Interviewer
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages format. Must be an array of messages." });
  }

  if (!aiClient) {
    // If API key is not configured, reply with a beautiful simulated response helper
    // that informs the user nicely but still answers basic things.
    // Let's implement fallback behavior so the app never fails on missing keys!
    const lastUserMsg = messages[messages.length - 1]?.content || "";
    const lower = lastUserMsg.toLowerCase();
    let reply = "Hello! I am Amith's AI Assistant. The developer's server is running in local preview. ";
    if (lower.includes("skills") || lower.includes("languages") || lower.includes("know")) {
      reply += "Amith excels in React.js, Python, FastAPI, TypeScript, n8n, Flowise, and MySQL. He specializes in building elegant dashboards, Generative AI integrations, and high-performance workflow automations.";
    } else if (lower.includes("experience") || lower.includes("work") || lower.includes("job")) {
      reply += "Amith has 2+ years of professional experience, currently working as a Software Engineer at Spotcheck Global since July 2023. He has built massive UAE Healthcare RCM software, OCR systems, and AI-powered marketing automation suites.";
    } else if (lower.includes("education") || lower.includes("college") || lower.includes("study")) {
      reply += "Amith holds a Bachelor of Computer Applications (BCA) from Nehru Arts and Science College (Aug 2020 - Apr 2023) with strong academic fundamentals.";
    } else if (lower.includes("contact") || lower.includes("email") || lower.includes("phone")) {
      reply += "You can contact Amith via email at amithmj08@gmail.com or call him at +91 8086693872. He is based in Kerala, India.";
    } else {
      reply += "I'm ready to discuss Amith's career! Feel free to ask about his projects like the RCM platform, OCR text extraction, or AI marketing automations.";
    }
    return res.json({ text: reply, simulated: true });
  }

  try {
    // Format conversation history for Gemini API
    const contents: any[] = [];
    
    // Format previous messages
    for (const msg of messages) {
      contents.push({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }]
      });
    }

    const systemInstruction = `
      You are "AI Amith", a professional, highly intelligent virtual representative and AI assistant representing Amith MJ, a brilliant Software Developer.
      Your goal is to answer questions from potential employers, recruiters, or website visitors about Amith's skills, qualifications, background, and projects.

      Here is Amith's actual resume data:
      ${RESUME_CONTEXT}

      GUIDELINES FOR YOUR PERSONALITY:
      1. Be warm, professional, humble, yet confident and highly skilled.
      2. Speak as if you are Amith's primary representative. You can refer to Amith as "Amith" or "I", but keep it highly professional.
      3. Focus on practical, real-world experience, such as his work with n8n workflow automations, FastAPI backend APIs, React.js micro frontend architectures, and OCR.
      4. Highlight his proactive approach to learning LLM technologies, Prompt Engineering, and AI-Assisted development (like ChatGPT, Claude, GitHub Copilot).
      5. Keep responses structured, concise, and easy to read using clean markdown and bullet points.
      6. If someone asks something completely unrelated to Amith or professional inquiries, politely guide them back to discussing Amith's skills and potential fit for developer roles.
    `;

    const response = await aiClient.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text || "I'm sorry, I couldn't process that query." });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: "Failed to communicate with AI model.", details: error.message });
  }
});

// Vite / static file serving setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
