import React from "react";
import { comparisonData, rbacMatrix, projectMeta } from "../data/projectData";
import {
  Radio,
  Shield,
  Layers,
  AlertTriangle,
  CheckCircle,
  FileText,
  UserCheck,
  TrendingUp,
  IndianRupee,
  Lock,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ProjectOverview() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">

      {/* Header */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-medium">
          <span>Project Overview & Scope</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white">
          The Problem of Connectivity in Modern UPI
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          India's Unified Payments Interface (UPI) processes billions of transactions monthly, but relies strictly on continuous cellular (4G/5G) or Wi-Fi data. In basements, underground parking lots, music festivals, rural hills, or disaster zones, transactions fail completely.
        </p>
      </div>

      {/* Problem vs Solution Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* The Failure Mode */}
        <div className="p-6 rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-500/30 space-y-4 shadow-sm">
          <div className="flex items-center gap-2.5 text-rose-600 dark:text-rose-400 font-bold text-sm">
            <AlertTriangle className="w-5 h-5" />
            <h3>The Status Quo: Synchronous Fragility</h3>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            Conventional UPI architectures require a synchronous end-to-end TLS session between the payer's mobile app and the NPCI/bank switch. If a user has 0 cellular bars:
          </p>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-mono">
            <li className="flex items-start gap-2">
              <span className="text-rose-500">✗</span> Payment instruction cannot be generated or queued.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-500">✗</span> Merchant cannot receive confirmation or digital proof.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-500">✗</span> Transactions abort with timeout errors (HTTP 504 / Network Unavailable).
            </li>
          </ul>
        </div>

        {/* The Solution: Mesh-Routed Deferred Settlement */}
        <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-500/30 space-y-4 shadow-sm">
          <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
            <CheckCircle className="w-5 h-5" />
            <h3>Our Solution: Mesh-Routed Deferred Settlement</h3>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            Our project decouples <strong>payment instruction authorization</strong> from <strong>backend clearing & settlement</strong>:
          </p>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 font-mono">
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 dark:text-emerald-400">✓</span> Sairam signs an authenticated, encrypted payment envelope locally in the basement dead zone.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 dark:text-emerald-400">✓</span> The packet hops via Bluetooth Low Energy (BLE) peer-to-peer through Mahanth and Veeresh.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 dark:text-emerald-400">✓</span> Bhavana steps outside into 4G range, automatically flushing the envelope to the core bank ledger to settle Prateek.
            </li>
          </ul>
        </div>
      </div>

      {/* Comparison Matrix: How We Compare to Existing Payment Tech */}
      <div className="space-y-4">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Technology Comparison
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-1">
            UPI Offline Mesh vs. Existing Payment Paradigms
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Analyzing operational boundaries between standard UPI, on-device wallets, voice USSD, soundboxes, and our mesh system.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-950/60 shadow-md">
          <table className="w-full text-xs">
            <thead className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 font-mono text-[11px]">
              <tr>
                <th className="py-3 px-4 text-left">Feature / Capability</th>
                <th className="py-3 px-4 text-left text-slate-500 dark:text-slate-400">Standard UPI 2.0</th>
                <th className="py-3 px-4 text-left text-slate-500 dark:text-slate-400">UPI Lite</th>
                <th className="py-3 px-4 text-left text-slate-500 dark:text-slate-400">UPI 123PAY</th>
                <th className="py-3 px-4 text-left text-slate-500 dark:text-slate-400">Paytm/PhonePe Soundbox</th>
                <th className="py-3 px-4 text-left text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10">Our System (UPI Mesh)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-mono text-[11px]">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                  <td className="py-3 px-4 font-bold text-slate-800 dark:text-slate-200">{row.feature}</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{row.standardUpi}</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{row.upiLite}</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{row.upi123Pay}</td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{row.soundbox}</td>
                  <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/5">{row.ourMesh}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RBAC & Threat Boundaries Matrix */}
      <div className="space-y-4">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Security & Trust Boundaries
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-1">
            Role-Based Access Control (RBAC) & Trust Matrix
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Clear differentiation of privileges and isolation barriers between untrusted intermediate nodes and core banking verifiers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rbacMatrix.map((rbac, i) => (
            <div key={i} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/60 space-y-3 glass-card shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-500" />
                  <span>{rbac.role}</span>
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                  Role #{i + 1}
                </span>
              </div>

              <div className="text-xs space-y-2">
                <div>
                  <span className="text-[10px] uppercase font-mono text-slate-500 block">Operating Environment:</span>
                  <span className="text-slate-700 dark:text-slate-300 font-mono text-[11px]">{rbac.environment}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-slate-500 block">Cryptographic Key Access:</span>
                  <span className="text-amber-600 dark:text-amber-300 font-mono text-[11px] font-semibold">{rbac.cryptographicKeys}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-slate-500 block">Authorized Privileges:</span>
                  <span className="text-emerald-700 dark:text-emerald-300 text-[11px]">{rbac.privileges}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-slate-500 block">Security Restrictions:</span>
                  <span className="text-rose-600 dark:text-rose-300 text-[11px]">{rbac.restrictions}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
        <Link to="/" className="text-xs font-mono text-slate-400 hover:text-emerald-400">
          ← Back to Home
        </Link>
        <Link
          to="/architecture"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all"
        >
          <span>Next: System Architecture</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
