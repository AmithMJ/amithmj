/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Project {
  id: string;
  title: string;
  category: "Full Stack" | "Frontend" | "AI & Automation" | "Extension";
  description: string;
  detailedDescription: string;
  technologies: string[];
  metrics?: string;
  highlights: string[];
  demoUrl?: string;
  githubUrl?: string;
  color: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  projects: string[];
  skillsInvolved: string[];
}

export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "AI & Productivity" | "Automation & Integration" | "Tools & Practices";
  level: number; // 0-100
  icon: string;
  description: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface WorkflowNode {
  id: string;
  label: string;
  type: "trigger" | "action" | "router" | "ai";
  status: "idle" | "running" | "success" | "failed";
  details: string;
  icon: string;
}

export interface WorkflowConnection {
  from: string;
  to: string;
}
