import React from "react";
import { Link } from "react-router-dom";
import { projectMeta } from "../data/projectData";
import GithubIcon from "./GithubIcon";
import { Shield, ArrowUp, ExternalLink, Heart, Lock, IndianRupee } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  };

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Project Overview", to: "/project" },
    { label: "System Architecture", to: "/architecture" },
    { label: "Cryptographic Core", to: "/security" },
    { label: "Transaction Workflow", to: "/workflow" },
    { label: "Attack Demonstrations", to: "/attacks" },
    { label: "Spring Boot Implementation", to: "/implementation" },
    { label: "Concurrency Testing", to: "/testing" },
    { label: "Interactive Mesh Lab", to: "/simulator" },
    { label: "UI Screenshots Gallery", to: "/gallery" },
    { label: "Project Team", to: "/team" }
  ];

  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800/80 bg-slate-100 dark:bg-[#02050e] text-slate-600 dark:text-slate-400 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-200 dark:border-slate-800/60">
          
          {/* Col 1: Project Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center text-white font-bold">
                ₹
              </div>
              <div>
                <h3 className="font-display font-bold text-slate-900 dark:text-slate-100 text-lg">
                  {projectMeta.title}
                </h3>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-semibold">
                  Mesh-Routed Deferred UPI Settlement
                </p>
              </div>
            </div>
            
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
              A comprehensive demonstration of offline financial transactions routed through a device mesh network. Combines hybrid encryption (RSA-OAEP + AES-256-GCM), atomic idempotency hashes, and optimistic locking to enable resilient payments in zero-connectivity environments.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[11px] font-mono">
                <Lock className="w-3 h-3" /> RSA-2048 + AES-256-GCM
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 text-[11px] font-mono">
                <IndianRupee className="w-3 h-3" /> Zero Double-Spend
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-[11px] font-mono">
                <Shield className="w-3 h-3" /> PKCS#12 Keystore
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-300 mb-4">
              Portfolio Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {navLinks.slice(0, 5).map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Technical & Code */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-300 mb-4">
              Resources & Lab
            </h4>
            <ul className="space-y-2 text-xs">
              {navLinks.slice(5).map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={projectMeta.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:underline font-semibold"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-500">
          <div className="text-center sm:text-left">
            <p className="italic text-slate-600 dark:text-slate-400">
              “Designed and developed as part of our CNS Course Project.”
            </p>
            <p className="font-mono text-[11px] mt-0.5">
              {projectMeta.courseCode} · {projectMeta.academicYear} · {projectMeta.institution}
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/30 text-xs transition-colors cursor-pointer shadow-sm"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-emerald-500" />
          </button>
        </div>
      </div>
    </footer>
  );
}
