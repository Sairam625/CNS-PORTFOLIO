import React, { useState } from "react";
import { technicalArchitectureLayers } from "../data/projectData";
import PacketVisualizer from "../components/PacketVisualizer";
import {
  GitBranch,
  Layers,
  Cpu,
  Radio,
  Lock,
  Database,
  ArrowDown,
  ArrowRight,
  Shield,
  Sliders,
  Server
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Architecture() {
  const [activeLayer, setActiveLayer] = useState(technicalArchitectureLayers[0]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Title */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium">
          <span>System Architecture & Topology</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white">
          Decentralized Mesh-to-Core Banking Topology
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          The system bridges two distinct operational universes: an ad-hoc, untrusted Bluetooth Low Energy peer mesh network operating without internet, and a centralized, highly-regulated Spring Boot ACID core banking ledger.
        </p>
      </div>

      {/* Layered 6-Tier Architecture Diagram (Interactive Flow) */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            Layered Flow
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-1">
            End-to-End Cryptographic & Network Pipeline
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Click on any architectural layer below to inspect its operational primitives and security boundaries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Vertical Pipeline Selector (5 Cols) */}
          <div className="lg:col-span-5 space-y-2">
            {technicalArchitectureLayers.map((layer, index) => {
              const isSelected = activeLayer.id === layer.id;
              return (
                <button
                  key={layer.id}
                  onClick={() => setActiveLayer(layer)}
                  className={`w-full p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-emerald-500/15 border-emerald-500/60 shadow-lg shadow-emerald-500/10 scale-[1.01]"
                      : "bg-white dark:bg-slate-950/60 border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {layer.title}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      Tier #{index + 1}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 mt-1 block">
                    {layer.tech}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Detailed Inspector Card (7 Cols) */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-5 glass-card shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">
                  Active Tier Inspector
                </span>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mt-0.5">
                  {activeLayer.title}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {activeLayer.tech}
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeLayer.description}
            </p>

            <div className="space-y-2 pt-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Core Cryptographic & System Primitives
              </span>
              <div className="flex flex-wrap gap-2">
                {activeLayer.elements.map((elem, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-medium"
                  >
                    {elem}
                  </span>
                ))}
              </div>
            </div>

            {/* Architecture SVG diagram snippet */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 text-[11px] font-mono text-slate-600 dark:text-slate-400 space-y-1">
              <div className="flex items-center justify-between text-slate-800 dark:text-slate-300 font-semibold mb-2">
                <span>Data Flow Direction:</span>
                <span className="text-emerald-600 dark:text-emerald-400">Unidirectional Transport</span>
              </div>
              <div className="p-2 bg-white dark:bg-black/60 rounded border border-slate-200 dark:border-slate-800 font-mono text-[10px] text-slate-700 dark:text-slate-300 overflow-x-auto">
                PaymentInstruction → AES-GCM Encrypt → RSA-OAEP Wrap → BLE Mesh Hop (TTL-1) → 4G Bridge → SHA-256 Check → Server Decrypt → DB Settle
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Packet Wire Format Section */}
      <div className="space-y-4">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Binary Wire Layout
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-1">
            Hybrid Encrypted Packet Anatomy
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            The exact 564-byte payload transmitted over the mesh network, protecting confidentiality against untrusted phone nodes.
          </p>
        </div>

        <PacketVisualizer />
      </div>

      {/* Mathematical Gossip Propagation Model */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 p-6 space-y-4 glass-card shadow-lg">
        <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-cyan-500" />
          <span>Gossip Mesh Propagation & Range Formula</span>
        </h3>
        
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          The simulated Bluetooth mesh determines direct transmission feasibility between node u(x₁, y₁) and node v(x₂, y₂) using Euclidean distance:
        </p>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 font-mono text-xs text-emerald-600 dark:text-emerald-400 text-center font-bold">
          {"d(u, v) = √[(x_u - x_v)² + (y_u - y_v)²]  ≤  R_{comm}  (default: 180 px ≈ 10 meters)"}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono pt-2">
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <span className="text-slate-500 dark:text-slate-400 block">TTL Decay:</span>
            <span className="text-amber-600 dark:text-amber-400 font-semibold">{"TTL_{next} = TTL_{curr} - 1"}</span>
            <span className="text-[10px] text-slate-500 block mt-1">Drops when TTL reaches 0</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <span className="text-slate-500 dark:text-slate-400 block">Probabilistic Loss:</span>
            <span className="text-rose-600 dark:text-rose-400 font-semibold">{"P(Drop) = λ_{loss} (0% to 100%)"}</span>
            <span className="text-[10px] text-slate-500 block mt-1">Retries allowed up to MaxRetries</span>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <span className="text-slate-500 dark:text-slate-400 block">Partition Isolation:</span>
            <span className="text-purple-600 dark:text-purple-400 font-semibold">{"Group(u) == Group(v)"}</span>
            <span className="text-[10px] text-slate-500 block mt-1">Cross-group links cut during partition</span>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <Link to="/project" className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold">
          ← Back to Project Overview
        </Link>
        <Link
          to="/security"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all shadow-md shadow-emerald-500/20"
        >
          <span>Next: Cryptographic Core</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
