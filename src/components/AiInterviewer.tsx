/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Bot, User, RefreshCw, Sparkles, Phone, HelpCircle } from "lucide-react";
import { ChatMessage } from "../types";

export default function AiInterviewer() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialGreeting = () => {
    setMessages([
      {
        id: "greet",
        role: "assistant",
        content: "Hello! I am **Amith's AI Representative**. I'm powered by Google Gemini 3.5-Flash with direct access to Amith's complete resume, professional background, and project experience.\n\nAsk me anything about Amith's expertise in **React.js**, **Python**, **FastAPI**, or his custom **n8n / Flowise automation suites**!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  useEffect(() => {
    initialGreeting();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      // Map message history to schema expected by server
      const chatHistory = [...messages, userMessage].map((msg) => ({
        role: msg.role,
        content: msg.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chatHistory })
      });

      const data = await res.json();
      
      const botMessage: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: data.text || "I apologize, but I encountered a processing anomaly. Please try querying again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err) {
      console.error("Failed to fetch chat response:", err);
      // Fallback message
      const errorMessage: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: "It seems my digital connection is experiencing high latency, but I can reassure you that Amith MJ has stellar experience in full-stack engineering! You can contact him directly at **amithmj08@gmail.com** or call **+91 8086693872**.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
    // Let state register, then trigger send
    setTimeout(() => {
      const btn = document.getElementById("chat-send-btn");
      if (btn) btn.click();
    }, 100);
  };

  const clearChat = () => {
    setMessages([]);
    setIsLoading(false);
    setTimeout(() => {
      initialGreeting();
    }, 100);
  };

  // Helper to format Markdown-like bold and bullet points in text
  const formatMessageContent = (text: string) => {
    return text.split("\n").map((line, idx) => {
      let element = line;
      
      // Handle bold tags (**text**)
      const boldRegex = /\*\*(.*?)\*\*/g;
      const parts = [];
      let lastIndex = 0;
      let match;
      
      while ((match = boldRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(<strong key={match.index} className="text-slate-100 font-semibold">{match[1]}</strong>);
        lastIndex = boldRegex.lastIndex;
      }
      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      const formattedLine = parts.length > 0 ? parts : element;

      // Handle bullet lists (* text)
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        return (
          <li key={idx} className="ml-4 list-disc text-xs text-slate-300 leading-relaxed my-1">
            {line.trim().substring(2)}
          </li>
        );
      }

      return (
        <p key={idx} className="text-xs text-slate-300 leading-relaxed my-1.5 break-words">
          {formattedLine}
        </p>
      );
    });
  };

  return (
    <div id="ai-interviewer" className="flex flex-col h-[520px] bg-white/5 rounded-2xl border border-white/10 overflow-hidden relative backdrop-blur-md">
      <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="bg-white/5 px-5 py-4 border-b border-white/5 flex items-center justify-between z-10">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-gradient-to-tr from-indigo-500/20 to-fuchsia-500/20 rounded-xl border border-indigo-500/30">
            <Bot className="w-4.5 h-4.5 text-indigo-400" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-sans font-medium text-xs text-white uppercase tracking-wider">Amith's Copilot Agent</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <p className="text-[9px] text-slate-400 font-mono mt-0.5 tracking-widest">POWERED_BY_GEMINI_3.5_FLASH</p>
          </div>
        </div>

        <button
          onClick={clearChat}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/5 transition-all cursor-pointer"
          title="Reset Interview"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Messages Thread */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 max-w-[85%] ${
              msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            }`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
              msg.role === "user"
                ? "bg-indigo-950/40 border-indigo-500/30 text-indigo-300"
                : "bg-white/5 border-white/5 text-slate-400"
            }`}>
              {msg.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>

            {/* Content speech bubble */}
            <div className={`p-3.5 rounded-xl border ${
              msg.role === "user"
                ? "bg-indigo-600/20 border-indigo-500/20 text-indigo-100"
                : "bg-[#020617] border-white/5 text-slate-300"
            }`}>
              <div className="font-sans space-y-1">
                {formatMessageContent(msg.content)}
              </div>
              <span className="block text-[8px] font-mono text-slate-500 mt-1.5 text-right">{msg.timestamp}</span>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 max-w-[80%] mr-auto">
            <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-slate-400 shrink-0">
              <Bot className="w-3.5 h-3.5 animate-spin text-indigo-400" />
            </div>
            <div className="bg-[#020617] border border-white/5 p-3.5 rounded-xl flex items-center gap-2">
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              <span className="text-[10px] font-mono text-slate-500">Formulating response...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested chips panel */}
      {messages.length === 1 && (
        <div className="px-5 pb-3 flex flex-wrap gap-1.5 z-10">
          <button
            onClick={() => handleQuickQuestion("What projects has Amith done?")}
            className="text-[10px] font-medium bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg border border-white/5 transition-all cursor-pointer"
          >
            🔎 What projects has he done?
          </button>
          <button
            onClick={() => handleQuickQuestion("What are his skills?")}
            className="text-[10px] font-medium bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg border border-white/5 transition-all cursor-pointer"
          >
            🛠️ Tell me about his tech stack
          </button>
          <button
            onClick={() => handleQuickQuestion("Is Amith open to relocation?")}
            className="text-[10px] font-medium bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg border border-white/5 transition-all cursor-pointer"
          >
            📍 Is he open to relocation?
          </button>
        </div>
      )}

      {/* Input box */}
      <form onSubmit={handleSend} className="bg-white/5 p-4 border-t border-white/5 flex items-center gap-2 z-10">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask a question about Amith's professional background..."
          className="flex-1 bg-[#020617] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500/50 transition-all font-sans"
        />
        <button
          type="submit"
          id="chat-send-btn"
          disabled={!inputValue.trim() || isLoading}
          className={`p-2.5 rounded-xl transition-all ${
            inputValue.trim() && !isLoading
              ? "bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-md shadow-indigo-600/25 border border-indigo-500/50"
              : "bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed"
          }`}
        >
          <Send className="w-3.5 h-3.5 fill-current" />
        </button>
      </form>
    </div>
  );
}
