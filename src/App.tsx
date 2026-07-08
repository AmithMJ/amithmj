/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  User,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ExternalLink,
  ChevronRight,
  Sparkles,
  BookOpen,
  Award,
  ArrowRight,
  Database,
  Cpu,
  Layers,
  Clock,
  Menu,
  X
} from "lucide-react";

import { PROJECTS_DATA, EXPERIENCE_DATA, SKILLS_DATA, EDUCATION_DATA, CERTIFICATIONS } from "./data";
import { Project } from "./types";

// Import Custom Modular Components
import GlassSidebar from "./components/GlassSidebar";
import AutomationSimulator from "./components/AutomationSimulator";
import OcrSandbox from "./components/OcrSandbox";
import AiInterviewer from "./components/AiInterviewer";
import profilePic from "./assets/images/profile_pic_1783440960908.jpg";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [skillCategory, setSkillCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [systemTime, setSystemTime] = useState<string>("");

  useEffect(() => {
    // Update local system time ticker
    const timer = setInterval(() => {
      const now = new Date();
      setSystemTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredSkills = SKILLS_DATA.filter(
    (s) => skillCategory === "All" || s.category === skillCategory
  );

  const skillCategories = ["All", "Frontend", "Backend", "AI & Productivity", "Automation & Integration", "Tools & Practices"];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans antialiased relative overflow-x-hidden selection:bg-indigo-500/30 selection:text-white">
      {/* Background Atmosphere: Liquid Effect */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] bg-purple-600/15 rounded-full blur-[80px] pointer-events-none" />

      {/* Outer Border Frame */}
      <div className="absolute inset-0 border border-white/5 pointer-events-none z-50 m-4 rounded-3xl" />

      <div className="max-w-[1550px] mx-auto p-4 sm:p-6 lg:p-8 min-h-screen flex flex-col justify-between">
        {/* Mobile Header Bar */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-slate-900/40 border border-slate-800/80 rounded-2xl mb-4 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/10 shrink-0">
              <img 
                src={profilePic} 
                alt="Amith MJ" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-display font-bold text-slate-100 text-sm">Amith MJ Portfolio</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-slate-950 border border-slate-850 rounded-2xl mb-4 overflow-hidden z-40 shadow-xl"
            >
              <div className="p-4 space-y-2">
                {[
                  { id: "overview", label: "Dashboard Hub" },
                  { id: "projects", label: "Project Explorer" },
                  { id: "workflow", label: "Node Automation" },
                  { id: "ocr", label: "OCR Capture Desk" },
                  { id: "skills", label: "Skills Matrix" },
                  { id: "assistant", label: "AI Representative" }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full px-4 py-3 text-left text-xs font-semibold rounded-xl border transition-all ${
                      activeTab === item.id
                        ? "bg-indigo-600/10 border-indigo-500/50 text-indigo-300"
                        : "bg-slate-900/40 border-slate-800/50 text-slate-400"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Workspace Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1">
          {/* Desktop Left Rail Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 h-full">
            <GlassSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          </aside>

          {/* Core Content Platform */}
          <main className="lg:col-span-9 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="flex-1"
              >
                {/* ---------------------------------- */}
                {/* 1. OVERVIEW / DASHBOARD TAB        */}
                {/* ---------------------------------- */}
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    {/* Welcome Banner Card (Bento Layout) */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      <div className="md:col-span-8 relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950/20 to-purple-950/20 border border-white/10 p-6 md:p-8 flex flex-col justify-between backdrop-blur-md">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                        
                        <div>
                          <p className="text-indigo-400 font-mono text-xs uppercase tracking-widest mb-3">// Welcome back, Guest</p>
                          <h2 className="font-display text-2xl md:text-3xl font-light text-slate-100 tracking-tight leading-tight mb-4">
                            Scaling enterprise systems & crafting digital <span className="font-serif italic text-emerald-400">precision</span> through code and automation.
                          </h2>
                          <p className="text-xs md:text-sm text-slate-400 leading-relaxed max-w-xl font-sans font-light">
                            Software Developer with 2+ years of professional experience, currently designing micro frontend healthcare modules, automated OCR capture desks, and autonomous AI-powered agent publishing pipelines.
                          </p>
                        </div>

                        {/* Interactive contact badges */}
                        <div className="flex flex-wrap gap-2.5 mt-6 border-t border-white/5 pt-4">
                          <a
                            href="mailto:amithmj08@gmail.com"
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-slate-100 border border-white/10 transition-all text-xs cursor-pointer"
                          >
                            <Mail className="w-3.5 h-3.5 text-indigo-400" />
                            amithmj08@gmail.com
                          </a>
                          <a
                            href="tel:+918086693872"
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-slate-100 border border-white/10 transition-all text-xs cursor-pointer"
                          >
                            <Phone className="w-3.5 h-3.5 text-emerald-400" />
                            +91 8086693872
                          </a>
                          <span className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 text-slate-300 border border-white/5 text-xs">
                            <MapPin className="w-3.5 h-3.5 text-rose-400" />
                            Kerala, India
                          </span>
                        </div>
                      </div>

                      {/* Side telemetry info card */}
                      <div className="md:col-span-4 bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col justify-between relative backdrop-blur-md">
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

                        <div className="flex items-center justify-between border-b border-white/5 pb-3">
                          <span className="text-[10px] uppercase tracking-widest font-mono text-slate-400">TELEMETRY_CLOCK</span>
                          <Clock className="w-4 h-4 text-slate-500" />
                        </div>

                        <div className="my-4">
                          <div className="text-3xl font-mono tracking-wider font-light text-emerald-400 glow-text-cyan">
                            {systemTime || "00:00:00"}
                          </div>
                          <div className="text-[10px] font-mono text-slate-500 mt-1.5 uppercase">LOC: KERALA_INDIA_GMT_PLUS_5_30</div>
                        </div>

                        <div className="border-t border-white/5 pt-3 space-y-1.5">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-slate-300">STATUS: OPEN_FOR_HIRE</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            <span className="text-slate-400 font-mono text-[10px]">ROLE: Software Engineer II</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Quick Metrics Indicators */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: "Engineering XP", val: "2+ Years", desc: "Enterprise & Scale" },
                        { label: "Workflow Nodes", val: "50+ Active", desc: "n8n & Flowise chains" },
                        { label: "OCR Documents", val: "10,000+", desc: "Parsed & schema-mapped" },
                        { label: "Client Projects", val: "12+ Delivered", desc: "UAE / India corporate" }
                      ].map((met, i) => (
                        <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4.5 text-center relative overflow-hidden backdrop-blur-md hover:border-indigo-500/30 transition-all group">
                          <div className="absolute top-0 right-0 w-12 h-12 bg-indigo-500/5 rounded-full blur-md pointer-events-none group-hover:bg-indigo-500/10 transition-all" />
                          <div className="text-[10px] uppercase tracking-wider font-sans text-slate-400">{met.label}</div>
                          <div className="text-xl md:text-2xl font-sans font-light text-indigo-300 mt-1.5">{met.val}</div>
                          <div className="text-[10px] font-mono text-slate-500 mt-1">{met.desc}</div>
                        </div>
                      ))}
                    </div>

                    {/* Bento Grid: Experience Timeline vs Certifications */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                      {/* Active Work Experience Timeline */}
                      <div className="md:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                        <div className="flex items-center gap-2 border-b border-white/5 pb-4 mb-4">
                          <Briefcase className="w-4 h-4 text-indigo-400" />
                          <h3 className="font-sans font-semibold text-white text-xs uppercase tracking-widest">Professional Journey</h3>
                        </div>

                        <div className="space-y-6">
                          {EXPERIENCE_DATA.map((exp) => (
                            <div key={exp.id} className="relative pl-5 border-l border-white/10">
                              {/* Glowing Dot indicator */}
                              <div className="absolute -left-[5.5px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                              
                              <div className="flex flex-wrap items-center justify-between gap-1">
                                <h4 className="font-sans font-medium text-white text-sm">{exp.role}</h4>
                                <span className="text-[9px] font-mono bg-white/10 text-indigo-300 px-2 py-0.5 rounded-md border border-white/5 tracking-wider">{exp.period}</span>
                              </div>
                              <div className="text-xs text-emerald-400 font-mono mt-0.5">{exp.company} • {exp.location}</div>
                              
                              <ul className="mt-3.5 space-y-2 text-slate-400 text-xs leading-relaxed font-light">
                                {exp.highlights.slice(0, 3).map((hl, index) => (
                                  <li key={index} className="flex items-start gap-1.5">
                                    <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                                    <span>{hl}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Education & Certifications Side */}
                      <div className="md:col-span-5 flex flex-col gap-6">
                        {/* Certifications Block */}
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex-1 backdrop-blur-md">
                          <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-3">
                            <Award className="w-4 h-4 text-emerald-400" />
                            <h3 className="font-sans font-semibold text-white text-xs uppercase tracking-widest">Distinctions & Certs</h3>
                          </div>

                          <div className="space-y-3">
                            {CERTIFICATIONS.map((cert, idx) => (
                              <div key={idx} className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all">
                                <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
                                  <Award className="w-3.5 h-3.5" />
                                </div>
                                <span className="text-xs text-slate-300 font-sans truncate">{cert}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Education Block */}
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                          <div className="flex items-center gap-2 border-b border-white/5 pb-3 mb-3">
                            <BookOpen className="w-4 h-4 text-indigo-400" />
                            <h3 className="font-sans font-semibold text-white text-xs uppercase tracking-widest">Academic Credentials</h3>
                          </div>

                          <div className="space-y-3">
                            {EDUCATION_DATA.slice(0, 1).map((edu, idx) => (
                              <div key={idx}>
                                <h4 className="font-sans font-medium text-white text-xs">{edu.degree}</h4>
                                <p className="text-[10px] text-indigo-400 font-mono mt-0.5">{edu.school} — {edu.period}</p>
                                <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed font-light">{edu.details}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ---------------------------------- */}
                {/* 2. PROJECT EXPLORER TAB            */}
                {/* ---------------------------------- */}
                {activeTab === "projects" && (
                  <div className="space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 gap-4">
                      <div>
                        <h2 className="font-sans font-semibold text-white text-base uppercase tracking-widest">Project Explorer</h2>
                        <p className="text-xs text-slate-400 mt-1">Interactive archive of production systems and AI integrations built by Amith.</p>
                      </div>
                    </div>

                    {/* Card grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {PROJECTS_DATA.map((proj) => (
                        <div
                          key={proj.id}
                          className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between transition-all hover:border-white/20 hover:bg-white/10 backdrop-blur-md cursor-pointer"
                          onClick={() => setSelectedProject(proj)}
                        >
                          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-indigo-500/10 transition-all" />

                          <div>
                            <div className="flex items-center justify-between mb-4">
                              <span className="text-[10px] font-mono tracking-wider bg-white/5 px-2.5 py-1 rounded-md border border-white/5 text-slate-400">
                                {proj.category}
                              </span>
                              {proj.metrics && (
                                <span className="text-[10px] font-mono text-emerald-400 font-semibold">{proj.metrics}</span>
                              )}
                            </div>

                            <h3 className="font-sans font-medium text-white group-hover:text-indigo-300 transition-colors">
                              {proj.title}
                            </h3>
                            <p className="text-xs text-slate-400 mt-2 font-sans font-light leading-relaxed line-clamp-3">
                              {proj.description}
                            </p>
                          </div>

                          <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between">
                            <div className="flex flex-wrap gap-1.5">
                              {proj.technologies.slice(0, 3).map((tech, idx) => (
                                <span key={idx} className="text-[9px] font-mono bg-white/5 px-2 py-0.5 rounded text-slate-500 border border-white/5">
                                  {tech}
                                </span>
                              ))}
                              {proj.technologies.length > 3 && (
                                <span className="text-[9px] font-mono text-slate-600">+{proj.technologies.length - 3}</span>
                              )}
                            </div>
                            
                            <span className="text-xs font-semibold text-indigo-400 flex items-center gap-1 group-hover:translate-x-1.5 transition-transform">
                              Analyze <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Expanded Project Details Drawer (Framer Motion Modal) */}
                    <AnimatePresence>
                      {selectedProject && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020617]/85 backdrop-blur-md">
                          <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="bg-[#020617] border border-white/10 w-full max-w-2xl rounded-3xl overflow-hidden relative shadow-2xl"
                          >
                            <button
                              onClick={() => setSelectedProject(null)}
                              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white cursor-pointer animate-none"
                            >
                              <X className="w-4 h-4" />
                            </button>

                            <div className="p-6 md:p-8">
                              <span className="text-[10px] font-mono tracking-wider bg-indigo-500/10 text-indigo-300 px-3 py-1 rounded-md border border-indigo-500/20">
                                {selectedProject.category}
                              </span>

                              <h3 className="font-sans font-medium text-white text-xl md:text-2xl mt-4">
                                {selectedProject.title}
                              </h3>

                              {selectedProject.metrics && (
                                <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 font-semibold bg-emerald-500/5 px-3 py-1 rounded-lg border border-emerald-500/15">
                                  KEY_OUTCOME: {selectedProject.metrics}
                                </div>
                              )}

                              <p className="text-xs md:text-sm text-slate-300 font-sans font-light mt-4.5 leading-relaxed">
                                {selectedProject.detailedDescription}
                              </p>

                              <div className="mt-6">
                                <h4 className="font-sans font-semibold text-white text-xs mb-3 flex items-center gap-1.5 uppercase tracking-widest">
                                  <Layers className="w-3.5 h-3.5 text-indigo-400" />
                                  Core Innovations & Highlights
                                </h4>
                                <ul className="space-y-2 text-xs text-slate-300 leading-relaxed font-light">
                                  {selectedProject.highlights.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-1.5" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="mt-6 border-t border-white/5 pt-4 flex flex-wrap gap-1.5">
                                {selectedProject.technologies.map((tech, idx) => (
                                  <span key={idx} className="text-[10px] font-mono bg-white/5 px-2.5 py-1 rounded-md border border-white/5 text-slate-400">
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {/* ---------------------------------- */}
                {/* 3. NODE AUTOMATION TAB             */}
                {/* ---------------------------------- */}
                {activeTab === "workflow" && (
                  <div className="space-y-6">
                    <div className="border-b border-white/5 pb-4">
                      <h2 className="font-sans font-semibold text-white text-base uppercase tracking-widest">Node Automation</h2>
                      <p className="text-xs text-slate-400 mt-1">
                        Interact with a mock execution pipeline showcasing Amith's specialized integration expertise with n8n and Flowise.
                      </p>
                    </div>
                    <AutomationSimulator />
                  </div>
                )}

                {/* ---------------------------------- */}
                {/* 4. OCR CAPTURE DESK TAB           */}
                {/* ---------------------------------- */}
                {activeTab === "ocr" && (
                  <div className="space-y-6">
                    <div className="border-b border-white/5 pb-4">
                      <h2 className="font-sans font-semibold text-white text-base uppercase tracking-widest">OCR Capture Desk</h2>
                      <p className="text-xs text-slate-400 mt-1">
                        A fully interactive interface mimicking Amith's work at Spotcheck Global, parsing raw text outputs into verified, schema-mapped entities.
                      </p>
                    </div>
                    <OcrSandbox />
                  </div>
                )}

                {/* ---------------------------------- */}
                {/* 5. SKILLS MATRIX TAB               */}
                {/* ---------------------------------- */}
                {activeTab === "skills" && (
                  <div className="space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-white/5 pb-4 gap-4">
                      <div>
                        <h2 className="font-sans font-semibold text-white text-base uppercase tracking-widest">Skills Matrix Grid</h2>
                        <p className="text-xs text-slate-400 mt-1">A curated look at Amith's core technical expertise, parsed by operational categories.</p>
                      </div>

                      {/* Category Switcher Tabs */}
                      <div className="flex flex-wrap gap-1.5 p-1 bg-white/5 rounded-xl border border-white/5">
                        {["All", "Frontend", "Backend", "AI & Productivity", "Automation & Integration"].map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSkillCategory(cat)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all cursor-pointer uppercase tracking-wider ${
                              skillCategory === cat
                                ? "bg-indigo-600 text-white"
                                : "text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Skill Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredSkills.map((skill, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-white/5 border border-white/10 rounded-2xl relative overflow-hidden group backdrop-blur-md"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-sans font-medium text-xs text-white group-hover:text-indigo-400 transition-colors">
                                {skill.name}
                              </h4>
                              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">{skill.category}</span>
                            </div>
                            <span className="text-xs font-mono font-semibold text-emerald-400">{skill.level}%</span>
                          </div>

                          <p className="text-[11px] text-slate-400 font-sans font-light leading-relaxed mb-3">
                            {skill.description}
                          </p>

                          {/* Interactive slider meter */}
                          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 0.8, ease: "easeOut" }}
                              className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ---------------------------------- */}
                {/* 6. AI ASSISTANT REPRESENTATIVE TAB */}
                {/* ---------------------------------- */}
                {activeTab === "assistant" && (
                  <div className="space-y-6">
                    <div className="border-b border-white/5 pb-4">
                      <h2 className="font-sans font-semibold text-white text-base uppercase tracking-widest">AI Representative Interviewer</h2>
                      <p className="text-xs text-slate-400 mt-1">
                        Interact in real-time with an AI chatbot preloaded with Amith's credentials, qualifications, and system architectures.
                      </p>
                    </div>
                    <AiInterviewer />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
