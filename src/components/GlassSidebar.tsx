/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { LayoutDashboard, Briefcase, Cpu, Code2, Bot, MessageSquare, Award, BookOpen, User } from "lucide-react";
import profilePic from "../assets/images/profile_pic_1783440960908.jpg";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function GlassSidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "workflow", label: "Automation", icon: Cpu },
    { id: "ocr", label: "OCR Capture", icon: Code2 },
    { id: "skills", label: "Skills Matrix", icon: Award },
    { id: "assistant", label: "AI Connect", icon: MessageSquare }
  ];

  return (
    <div className="flex flex-col h-full justify-between p-1">
      {/* Branding Header with Glass Depth */}
      <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-white/5 backdrop-blur-2xl p-6 mb-5">
        {/* Abstract floating shapes behind */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col gap-4 z-10 relative">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-emerald-400 p-[1px] shadow-lg overflow-hidden">
            <img 
              src={profilePic} 
              alt="Amith MJ" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          <div>
            <h1 className="font-sans font-semibold tracking-tight text-white text-lg">Amith MJ</h1>
            <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase mt-1">Software Developer</p>
          </div>
        </div>
      </div>

      {/* Navigation Deck */}
      <div className="flex-1 space-y-2.5 bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="w-full relative group cursor-pointer text-left"
            >
              <div className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative z-10 border ${
                isActive 
                  ? "bg-white/10 text-white border-white/10 font-bold" 
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5 border-transparent"
              }`}>
                <Icon className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300"}`} />
                <span className="text-[10px] uppercase tracking-widest font-sans">{item.label}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Meta Details with Elegant Dark Hire alert */}
      <div className="mt-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 p-4 relative backdrop-blur-md">
        <p className="text-[10px] text-indigo-300 uppercase tracking-widest font-bold mb-1.5">Available for Hire</p>
        <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
          Currently exploring roles in React, FastAPI, Python & Generative AI workflows.
        </p>
      </div>
    </div>
  );
}
