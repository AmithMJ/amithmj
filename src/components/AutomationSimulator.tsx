/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, RotateCcw, CheckCircle, Database, Server, Cpu, Sparkles, Terminal, Activity } from "lucide-react";
import { WorkflowNode, WorkflowConnection } from "../types";

export default function AutomationSimulator() {
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    { id: "1", label: "Webhook Trigger", type: "trigger", status: "idle", details: "Topic Submitted: 'Top React 19 Features'", icon: "Terminal" },
    { id: "2", label: "Flowise AI Orchestrator", type: "ai", status: "idle", details: "Drafting prompt templates & SEO targets", icon: "Sparkles" },
    { id: "3", label: "FastAPI Content Agent", type: "action", status: "idle", details: "Writing, grammar correction & plagiarism audit", icon: "Cpu" },
    { id: "4", label: "n8n Router Node", type: "router", status: "idle", details: "Publishing to social streams", icon: "Database" },
  ]);

  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const resetWorkflow = () => {
    setIsRunning(false);
    setCurrentStep(-1);
    setNodes((prev) => prev.map((n) => ({ ...n, status: "idle" })));
    setLogs([]);
    addLog("System initialized. Automation workflow idle.");
  };

  useEffect(() => {
    resetWorkflow();
  }, []);

  const runWorkflow = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStep(0);
    setLogs([]);

    // Step 1: Webhook Trigger
    setNodes((prev) =>
      prev.map((n, idx) => (idx === 0 ? { ...n, status: "running" } : n))
    );
    addLog("⚡ [Webhook] Webhook trigger detected! Incoming payload received: { topic: 'Top React 19 Features' }");

    await new Promise((r) => setTimeout(r, 2000));
    setNodes((prev) =>
      prev.map((n, idx) => (idx === 0 ? { ...n, status: "success" } : n))
    );
    addLog("✅ [Webhook] Payload parsed. Initiating execution thread ID: 0xf92b");

    // Step 2: Flowise AI
    setCurrentStep(1);
    setNodes((prev) =>
      prev.map((n, idx) => (idx === 1 ? { ...n, status: "running" } : n))
    );
    addLog("🧠 [Flowise AI] Orchestrating LLM Chain with Gemini-3.5-Flash...");
    addLog("🧠 [Flowise AI] Analyzing SEO terms: 'React 19 Hooks', 'use() API', 'Server Components'");

    await new Promise((r) => setTimeout(r, 2500));
    setNodes((prev) =>
      prev.map((n, idx) => (idx === 1 ? { ...n, status: "success" } : n))
    );
    addLog("✅ [Flowise AI] Prompts formulated and structured context formatted.");

    // Step 3: FastAPI Content Agent
    setCurrentStep(2);
    setNodes((prev) =>
      prev.map((n, idx) => (idx === 2 ? { ...n, status: "running" } : n))
    );
    addLog("⚙️ [FastAPI] Directing prompt payloads to /api/v1/generator microservice...");
    addLog("⚙️ [FastAPI] Performing real-time readability auditing & formatting rules...");

    await new Promise((r) => setTimeout(r, 2500));
    setNodes((prev) =>
      prev.map((n, idx) => (idx === 2 ? { ...n, status: "success" } : n))
    );
    addLog("✅ [FastAPI] Clean markup compiled. Document size: 1,420 words.");

    // Step 4: n8n Router Node
    setCurrentStep(3);
    setNodes((prev) =>
      prev.map((n, idx) => (idx === 3 ? { ...n, status: "running" } : n))
    );
    addLog("🌐 [n8n Router] Distributing structured publish blocks to platforms...");
    addLog("🌐 [n8n Router] POST request sent to LinkedIn API: SUCCESS (201 Created)");
    addLog("🌐 [n8n Router] POST request sent to Facebook Graph API: SUCCESS (201 Created)");

    await new Promise((r) => setTimeout(r, 2000));
    setNodes((prev) =>
      prev.map((n, idx) => (idx === 3 ? { ...n, status: "success" } : n))
    );
    addLog("✨ [System] Workflow executed fully in 9.0s. All nodes reporting 200 OK!");
    setIsRunning(false);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Terminal": return <Terminal className="w-5 h-5 text-indigo-400" />;
      case "Sparkles": return <Sparkles className="w-5 h-5 text-fuchsia-400" />;
      case "Cpu": return <Cpu className="w-5 h-5 text-cyan-400" />;
      case "Database": return <Database className="w-5 h-5 text-emerald-400" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  return (
    <div id="automation-sim" className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full p-1">
      {/* Visual Canvas */}
      <div className="lg:col-span-7 flex flex-col justify-between h-full bg-white/5 rounded-2xl p-6 border border-white/10 relative overflow-hidden backdrop-blur-md">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Top bar controls */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4 z-10">
          <div>
            <h3 className="font-sans font-medium text-xs text-white uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              AI & Automation Pipeline
            </h3>
            <p className="text-[11px] text-slate-400 font-mono mt-1">Amith's Marketing Suite Node Engine</p>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={runWorkflow}
              disabled={isRunning}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer ${
                isRunning
                  ? "bg-indigo-500/20 text-indigo-300 cursor-not-allowed border border-white/5"
                  : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25 border border-indigo-500/50"
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              {isRunning ? "Running" : "Test Run"}
            </button>
            <button
              onClick={resetWorkflow}
              disabled={isRunning}
              className="flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 border border-white/10 transition-all cursor-pointer"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Workflow Grid / Nodes List */}
        <div className="relative my-8 flex flex-col gap-6 z-10">
          {nodes.map((node, idx) => {
            const isNodeActive = node.status === "running";
            const isNodeSuccess = node.status === "success";
            
            return (
              <React.Fragment key={node.id}>
                {/* Node Box */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative p-4 rounded-xl border transition-all duration-300 ${
                    isNodeActive
                      ? "bg-[#020617]/90 border-indigo-500/80 shadow-[0_0_15px_rgba(99,102,241,0.25)] ring-1 ring-indigo-500/30"
                      : isNodeSuccess
                      ? "bg-white/10 border-emerald-500/60 shadow-[0_0_10px_rgba(16,185,129,0.1)]"
                      : "bg-white/5 border-white/5"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className={`p-2.5 rounded-lg transition-all ${
                      isNodeActive ? "bg-indigo-500/20 scale-110" : "bg-[#020617] border border-white/5"
                    }`}>
                      {getIcon(node.icon)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-sans font-medium text-xs text-white">{node.label}</h4>
                        <span className={`text-[9px] uppercase tracking-wider font-mono px-2 py-0.5 rounded-full border ${
                          node.status === "running"
                            ? "bg-indigo-500/10 text-indigo-400 animate-pulse border-indigo-500/20"
                            : node.status === "success"
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-white/5 text-slate-500 border-white/5"
                        }`}>
                          {node.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1 truncate font-light font-sans">{node.details}</p>
                    </div>
                  </div>

                  {/* Visual Laser Indicator */}
                  {isNodeActive && (
                    <div className="absolute inset-0 border border-indigo-400/40 rounded-xl pointer-events-none animate-pulse" />
                  )}
                </motion.div>

                {/* Connection line between nodes */}
                {idx < nodes.length - 1 && (
                  <div className="flex justify-center -my-3 h-6 relative">
                    <div className="w-[1.5px] bg-white/5 h-full relative overflow-hidden">
                      {currentStep === idx && (
                        <motion.div
                          initial={{ top: "-100%" }}
                          animate={{ top: "100%" }}
                          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                          className="absolute w-full h-1/2 bg-gradient-to-b from-transparent via-indigo-400 to-transparent"
                        />
                      )}
                      {currentStep > idx && (
                        <div className="absolute inset-0 bg-emerald-500/80" />
                      )}
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Dashboard Status Pill Footer */}
        <div className="flex items-center gap-4 text-[10px] font-mono text-slate-500 border-t border-white/5 pt-4 z-10">
          <span className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${isRunning ? "bg-indigo-400 animate-ping" : "bg-emerald-500"}`} />
            ENGINE: {isRunning ? "EXECUTING_PIPELINE" : "STANDBY"}
          </span>
          <span>•</span>
          <span>FLOW: marketing-publishing-loop.json</span>
        </div>
      </div>

      {/* Live Logging / Console Output */}
      <div className="lg:col-span-5 flex flex-col bg-[#020617]/90 rounded-2xl border border-white/10 overflow-hidden font-mono text-xs">
        {/* Terminal Header */}
        <div className="bg-white/5 px-4 py-3 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            <span className="text-slate-400 font-medium ml-2 tracking-wide font-sans text-[10px] uppercase">Workflow Terminal</span>
          </div>
          <span className="text-[9px] text-slate-500 font-mono tracking-widest">STDOUT</span>
        </div>

        {/* Console Box */}
        <div className="flex-1 p-4 overflow-y-auto space-y-2.5 bg-transparent text-indigo-200/90 max-h-[380px] min-h-[250px] lg:max-h-none">
          <div className="text-slate-500 italic font-mono mb-2">// Flowise & n8n Live Logging Interface</div>
          
          <AnimatePresence>
            {logs.length === 0 ? (
              <div className="text-slate-500 text-center py-10">
                Click "Test Run" to trigger automated AI publish sequences.
              </div>
            ) : (
              logs.map((log, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`${
                    log.includes("✅") || log.includes("✨")
                      ? "text-emerald-400"
                      : log.includes("⚡") || log.includes("⚙️")
                      ? "text-indigo-300"
                      : log.includes("🧠")
                      ? "text-fuchsia-300"
                      : "text-slate-400"
                  }`}
                >
                  {log}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
