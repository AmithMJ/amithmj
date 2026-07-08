/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileText, Eye, AlertCircle, RefreshCw, Layers, CheckCircle2, Check, Edit2 } from "lucide-react";

interface SampleDocument {
  id: string;
  name: string;
  type: string;
  size: string;
  data: {
    invoiceNo: string;
    issueDate: string;
    clientName: string;
    totalAmount: string;
    taxAmount: string;
    items: string[];
  };
}

const SAMPLE_DOCS: SampleDocument[] = [
  {
    id: "doc1",
    name: "uae_medical_invoice_1092.pdf",
    type: "Scanned Medical Invoice (RCM)",
    size: "420 KB",
    data: {
      invoiceNo: "INV-2023-1092",
      issueDate: "2023-11-12",
      clientName: "Spotcheck Patient Services - UAE",
      totalAmount: "AED 4,500.00",
      taxAmount: "AED 225.00",
      items: ["Emergency Consultation", "Full Hematology Lab", "RCM Billing Administration fee"]
    }
  },
  {
    id: "doc2",
    name: "abu_dhabi_conformity_cert.png",
    type: "ADQCC Quality Approval Receipt",
    size: "1.2 MB",
    data: {
      invoiceNo: "ADQCC-CERT-904",
      issueDate: "2024-02-15",
      clientName: "Abu Dhabi Quality and Conformity Council",
      totalAmount: "AED 12,000.00",
      taxAmount: "AED 600.00",
      items: ["Product Compliance Auditing", "Safety Lab Certification", "Advisory Services Fee"]
    }
  }
];

export default function OcrSandbox() {
  const [selectedDoc, setSelectedDoc] = useState<SampleDocument>(SAMPLE_DOCS[0]);
  const [scanState, setScanState] = useState<"idle" | "scanning" | "completed">("idle");
  const [editableData, setEditableData] = useState<any>(SAMPLE_DOCS[0].data);
  const [savedData, setSavedData] = useState<boolean>(false);

  const startScan = () => {
    setScanState("scanning");
    setSavedData(false);
    setTimeout(() => {
      setScanState("completed");
    }, 2800);
  };

  const handleDocSelect = (doc: SampleDocument) => {
    setSelectedDoc(doc);
    setScanState("idle");
    setEditableData(doc.data);
    setSavedData(false);
  };

  const handleFieldChange = (field: string, value: string) => {
    setEditableData((prev: any) => ({
      ...prev,
      [field]: value
    }));
  };

  const saveOcrEdits = () => {
    setSavedData(true);
    setTimeout(() => {
      setSavedData(false);
    }, 3000);
  };

  return (
    <div id="ocr-sandbox" className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-1">
      {/* File Selector & Document Viewport */}
      <div className="lg:col-span-6 flex flex-col bg-white/5 rounded-2xl p-5 border border-white/10 relative overflow-hidden backdrop-blur-md">
        <h3 className="font-sans font-medium text-xs text-white uppercase tracking-widest flex items-center gap-2 mb-4">
          <Layers className="w-4 h-4 text-cyan-400" />
          OCR Intelligent Capture Desk
        </h3>

        {/* Selection bar */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {SAMPLE_DOCS.map((doc) => (
            <button
              key={doc.id}
              onClick={() => handleDocSelect(doc)}
              className={`p-3 rounded-xl border text-left transition-all ${
                selectedDoc.id === doc.id
                  ? "bg-[#020617] border-cyan-500/50 shadow-md shadow-cyan-500/5"
                  : "bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10"
              } cursor-pointer`}
            >
              <div className="flex items-center gap-2">
                <FileText className={`w-4 h-4 ${selectedDoc.id === doc.id ? "text-cyan-400" : "text-slate-500"}`} />
                <span className="text-[11px] font-semibold text-slate-200 truncate">{doc.name}</span>
              </div>
              <div className="text-[10px] text-slate-500 font-sans mt-1.5">{doc.type}</div>
            </button>
          ))}
        </div>

        {/* Scanned Document Viewport Frame */}
        <div className="flex-1 bg-[#020617] rounded-xl border border-white/5 p-4 flex flex-col justify-between items-center relative overflow-hidden min-h-[220px]">
          {/* Watermark Grid Background */}
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

          {scanState === "idle" && (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 z-10">
              <FileText className="w-12 h-12 text-slate-600 mb-3 animate-pulse" />
              <p className="text-xs font-semibold text-slate-400 font-sans">{selectedDoc.name}</p>
              <p className="text-[11px] text-slate-500 mt-1">Ready for text extraction pipeline.</p>
              <button
                onClick={startScan}
                className="mt-4 px-4 py-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 text-white font-semibold text-xs tracking-wide rounded-lg shadow-lg shadow-cyan-500/20 border border-cyan-500/30 transition-all cursor-pointer"
              >
                Trigger Scan Extract
              </button>
            </div>
          )}

          {scanState === "scanning" && (
            <div className="flex-1 flex flex-col items-center justify-center w-full h-full relative z-10">
              {/* Laser Scan Line Overlay */}
              <div className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_12px_rgba(34,211,238,0.8)] animate-laser pointer-events-none" />
              
              <RefreshCw className="w-10 h-10 text-cyan-400 animate-spin mb-4" />
              <p className="text-xs font-mono text-cyan-400 font-semibold tracking-wider uppercase animate-pulse">Running OCR Matrix Engine...</p>
              <p className="text-[11px] text-slate-500 mt-1 font-mono">CALIBRATING_COORDINATES_AND_EXTRACTING_GLYPHS</p>
            </div>
          )}

          {scanState === "completed" && (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 z-10">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-3" />
              <p className="text-xs font-semibold text-slate-200 font-sans">{selectedDoc.name}</p>
              <p className="text-[11px] text-emerald-400/80 font-mono mt-1">OCR EXTRACTION 100% COMPLETE</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Relational JSON mapping generated in client payload.</p>
              <button
                onClick={startScan}
                className="mt-4 px-3 py-1.5 bg-[#020617] border border-white/5 hover:border-white/10 text-slate-300 hover:text-slate-100 font-medium text-[10px] rounded-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <RefreshCw className="w-3 h-3" /> Re-scan Invoice
              </button>
            </div>
          )}

          {/* Document statistics footer */}
          <div className="w-full border-t border-white/5 pt-2 flex items-center justify-between text-[10px] font-mono text-slate-500 z-10">
            <span>SIZE: {selectedDoc.size}</span>
            <span>FORMAT: PDF / METRIC_RAW</span>
          </div>
        </div>
      </div>

      {/* Structured OCR Results Editor */}
      <div className="lg:col-span-6 flex flex-col bg-white/5 rounded-2xl p-5 border border-white/10 h-full justify-between backdrop-blur-md">
        <div className="w-full">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-sans font-medium text-xs text-white uppercase tracking-widest flex items-center gap-1.5">
              <Edit2 className="w-3.5 h-3.5 text-indigo-400" />
              Verified Schema Outputs
            </h3>
            <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded-md border border-indigo-500/20">
              {scanState === "completed" ? "Extracted Data" : "Preview Schema"}
            </span>
          </div>

          <div className="space-y-3.5">
            {/* Field: Invoice No */}
            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5">Invoice Identifier</label>
              <input
                type="text"
                disabled={scanState !== "completed"}
                value={scanState === "completed" ? editableData.invoiceNo : "••••••••••••"}
                onChange={(e) => handleFieldChange("invoiceNo", e.target.value)}
                className="w-full bg-[#020617] border border-white/5 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-all font-mono disabled:opacity-40"
              />
            </div>

            {/* Field: Date */}
            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5">Issue Timestamp</label>
              <input
                type="text"
                disabled={scanState !== "completed"}
                value={scanState === "completed" ? editableData.issueDate : "••••-••-••"}
                onChange={(e) => handleFieldChange("issueDate", e.target.value)}
                className="w-full bg-[#020617] border border-white/5 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-all font-mono disabled:opacity-40"
              />
            </div>

            {/* Field: Client Name */}
            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5">Issuing Authority / Client</label>
              <input
                type="text"
                disabled={scanState !== "completed"}
                value={scanState === "completed" ? editableData.clientName : "••••••••••••••••••••••••"}
                onChange={(e) => handleFieldChange("clientName", e.target.value)}
                className="w-full bg-[#020617] border border-white/5 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-all font-sans disabled:opacity-40"
              />
            </div>

            {/* Row of Money Fields */}
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5">Total Amount</label>
                <input
                  type="text"
                  disabled={scanState !== "completed"}
                  value={scanState === "completed" ? editableData.totalAmount : "••••••••"}
                  onChange={(e) => handleFieldChange("totalAmount", e.target.value)}
                  className="w-full bg-[#020617] border border-white/5 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-all font-mono disabled:opacity-40"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5">Aggregated Tax</label>
                <input
                  type="text"
                  disabled={scanState !== "completed"}
                  value={scanState === "completed" ? editableData.taxAmount : "••••••••"}
                  onChange={(e) => handleFieldChange("taxAmount", e.target.value)}
                  className="w-full bg-[#020617] border border-white/5 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-all font-mono disabled:opacity-40"
                />
              </div>
            </div>

            {/* Listed Line items */}
            <div>
              <label className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1.5">Parsed Item Classifications</label>
              <div className="bg-[#020617] border border-white/5 rounded-lg p-2.5 max-h-[110px] overflow-y-auto space-y-1.5">
                {scanState === "completed" ? (
                  editableData.items.map((itm: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span className="truncate">{itm}</span>
                    </div>
                  ))
                ) : (
                  <div className="text-slate-600 text-xs italic py-2">Nodes remaining unmapped...</div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Action Commit Row */}
        <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between">
          <div className="text-[10px] text-slate-500 flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-amber-500" />
            Validate scanned data before database commit.
          </div>
          
          <button
            onClick={saveOcrEdits}
            disabled={scanState !== "completed"}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
              scanState === "completed"
                ? "bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white shadow-lg shadow-emerald-500/10 cursor-pointer"
                : "bg-white/5 text-slate-500 border border-white/5 cursor-not-allowed"
            }`}
          >
            {savedData ? (
              <span className="flex items-center gap-1">
                <Check className="w-3 h-3" /> Committed
              </span>
            ) : (
              "Commit Database Record"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
