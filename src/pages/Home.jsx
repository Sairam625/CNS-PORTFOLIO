import React from "react";
import { Link } from "react-router-dom";
import { projectMeta } from "../data/projectData";
import InteractiveFlowPlayer from "../components/InteractiveFlowPlayer";
import {
  ShieldCheck,
  Lock,
  Radio,
  Zap,
  ArrowRight,
  GitBranch,
  Bug,
  Cpu,
  Code2,
  CheckCircle2,
  PlayCircle,
  Users,
  IndianRupee,
  Layers,
  ChevronRight,
  ExternalLink,
  Image,
  Maximize2
} from "lucide-react";

export default function Home() {
  const sectionsGrid = [
    {
      to: "/project",
      title: "Project Overview",
      desc: "Problem statement, UPI 123PAY vs Soundbox comparison, RBAC trust boundaries.",
      icon: Radio,
      tag: "Problem & Scope"
    },
    {
      to: "/architecture",
      title: "System Architecture",
      desc: "Interactive 6-tier architecture diagram, 5-device mesh topology, packet wire format.",
      icon: GitBranch,
      tag: "6-Tier SVG"
    },
    {
      to: "/security",
      title: "Cryptographic Core",
      desc: "Deep dive into RSA-OAEP, AES-256-GCM, SHA-256 idempotency, AEAD tags & keystore.",
      icon: Lock,
      tag: "Hybrid Crypto"
    },
    {
      to: "/workflow",
      title: "Transaction Workflow",
      desc: "Step-by-step 7-stage payment lifecycle from offline generation to ACID bank settlement.",
      icon: Cpu,
      tag: "7 Lifecycle Steps"
    },
    {
      to: "/attacks",
      title: "Threats & Defences",
      desc: "Executable attack simulator covering tampering, replay, expired packets & invalid amounts.",
      icon: Bug,
      tag: "4 Live Scenarios"
    },
    {
      to: "/simulator",
      title: "Live Mesh Network Lab",
      desc: "Interactive simulator with virtual devices, range tuning, network partitions & live rupees.",
      icon: PlayCircle,
      tag: "Interactive Lab",
      highlight: true
    },
    {
      to: "/implementation",
      title: "Spring Boot Stack",
      desc: "Codebase architecture, REST API reference, PKCS#12 keystore & JPA models.",
      icon: Code2,
      tag: "Java / Spring Boot"
    },
    {
      to: "/testing",
      title: "Concurrency & Audit",
      desc: "Multi-threaded race condition tests (3 bridges simultaneous delivery) & daily limit audits.",
      icon: CheckCircle2,
      tag: "100% Passed"
    },
    {
      to: "/team",
      title: "Project Team",
      desc: "Meet the engineering students and faculty mentors behind this CNS project.",
      icon: Users,
      tag: "5 Members"
    },
    {
      to: "/gallery",
      title: "Screenshots & UI Gallery",
      desc: "Execution UI proofs, dashboard telemetry, and verification captures from the project report.",
      icon: Image,
      tag: "5 Figures",
      highlight: true
    }
  ];

  return (
    <div className="space-y-20 py-8">
      
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pt-6 sm:pt-12">
        
        {/* Glow ambient background effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/15 via-cyan-500/10 to-transparent blur-[120px] pointer-events-none rounded-full" />
        
        <div className="text-center space-y-6 max-w-4xl mx-auto relative z-10">
          
          {/* Institutional / Academic Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>{projectMeta.courseCode} · CNS Course Project Portfolio · {projectMeta.academicYear}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl font-extrabold font-display tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Secure Offline UPI Payments via{" "}
            <span className="bg-gradient-to-r from-emerald-500 via-cyan-500 to-amber-500 bg-clip-text text-transparent">
              Device Mesh Routing
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Send money in basements, disaster zones, or crowded arenas with zero cellular coverage. 
            Encrypted payment packets gossip across untrusted phones until reaching an internet-enabled bridge for deferred ACID settlement.
          </p>

          {/* Key CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/simulator"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
            >
              <PlayCircle className="w-4 h-4 fill-current" />
              <span>Launch Live Mesh Lab</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/security"
              className="px-6 py-3 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/80 hover:border-emerald-500/40 font-semibold text-sm flex items-center gap-2 transition-all shadow-sm cursor-pointer"
            >
              <Lock className="w-4 h-4 text-emerald-500" />
              <span>Explore Cryptography</span>
            </Link>

            <a
              href={projectMeta.github.url}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 rounded-xl bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800 text-sm flex items-center gap-1.5 transition-all shadow-sm"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Financial Stats Bar */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-left">
            {projectMeta.stats.map((st, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 shadow-sm glass-card"
              >
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{st.label}</div>
                <div className="text-xl font-bold font-finance text-emerald-600 dark:text-emerald-400 mt-0.5">
                  {st.value}
                </div>
                <div className="text-[10px] text-slate-500 font-mono truncate">{st.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Simulation Video Tour (Voice, Subtitles, Automatic Simulation) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InteractiveFlowPlayer />
      </section>

      {/* 9-Card Navigation Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
            Explore Every Dimension of the Portfolio
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            A complete walk-through of the cryptography, networking, fault tolerance, and security audit results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sectionsGrid.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group rounded-2xl p-6 border transition-all duration-200 glass-card glass-card-hover flex flex-col justify-between ${
                  item.highlight
                    ? "border-emerald-500/50 bg-emerald-50/50 dark:bg-gradient-to-br dark:from-emerald-950/30 dark:to-slate-900 shadow-md ring-1 ring-emerald-500/20"
                    : "border-slate-200 dark:border-slate-800/80 hover:border-emerald-500/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <span>Open Section</span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-gradient-to-br dark:from-slate-950 dark:via-[#070e1e] dark:to-slate-950 p-8 sm:p-12 shadow-xl glass-card">
          <div className="max-w-3xl mb-8 space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Why This Project Matters
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 dark:text-white">
              The 4 Pillars of Resilient Offline FinTech
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                <Radio className="w-4 h-4" />
                <h4>1. Zero-Internet Packet Propagation</h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Payments are initiated and signed completely offline. Hop-by-hop gossip emulation enables packets to travel through nearby phones like physical currency.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 space-y-2">
              <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-sm">
                <Lock className="w-4 h-4" />
                <h4>2. Untrusted Carrier Privacy</h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Intermediate stranger phones carry encrypted envelopes without accessing user VPAs, PINs, or rupee amounts. AES-GCM tags reject any single-bit tampering.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 space-y-2">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-sm">
                <ShieldCheck className="w-4 h-4" />
                <h4>3. Zero Double-Spend Settlement</h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Pre-decryption SHA-256 ciphertext hashing combined with atomic ConcurrentHashMap claims and database uniqueness constraints guarantees payments settle exactly once.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-800/80 space-y-2">
              <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400 font-bold text-sm">
                <Zap className="w-4 h-4" />
                <h4>4. Fault & Partition Tolerance</h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                The mesh gracefully handles network drops, range limits, packet loss, and group partitions, queuing packets until link connectivity is restored.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
