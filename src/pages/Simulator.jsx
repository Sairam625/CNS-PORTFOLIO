import React from "react";
import MeshNetworkSimulator from "../components/MeshNetworkSimulator";
import {
  PlayCircle,
  Radio,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Shield,
  IndianRupee
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Simulator() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">

      {/* Title */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-medium">
          <span>Interactive Execution Environment</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white">
          UPI Mesh Network Interactive Lab
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Full software-based ad-hoc mesh simulator mirroring the Spring Boot backend's <code>MeshSimulatorService</code> and <code>MeshSimulationService</code>. Tune communication ranges, simulate physical network partitions, inject payments, and watch real-time ledger settlement.
        </p>
      </div>

      {/* Main Interactive Simulator Component */}
      <MeshNetworkSimulator />

      {/* Recommended Lab Experiments */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Recommended Experiments
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-1">
            Three Hands-On Scenarios to Try in the Lab
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-3 glass-card shadow-lg">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <h3>1. Standard Payment Delivery</h3>
            </div>
            <ol className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Keep default range (175px) & 0% partition.</li>
              <li>Click <strong>"Encrypt & Drop in Mesh"</strong> (₹500).</li>
              <li>Click <strong>"Run 1 Gossip Hop"</strong> 2 or 3 times.</li>
              <li>Notice the packet hopping to Stranger 1 & 3, then Bridge.</li>
              <li>Click <strong>"Bridge Flush to Backend"</strong> and observe Alice debited ₹500, Bob credited ₹500.</li>
            </ol>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-3 glass-card shadow-lg">
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" />
              <h3>2. Network Partition & Recovery</h3>
            </div>
            <ol className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Click <strong>"Simulate Partition"</strong> (splits Group A & B).</li>
              <li>Inject a new payment of ₹250.</li>
              <li>Click <strong>"Run 1 Gossip Hop"</strong> several times.</li>
              <li>Notice the packet cannot cross to Stranger 3 or Bridge!</li>
              <li>Click <strong>"Heal Partition"</strong>.</li>
              <li>Run gossip again: the packet crosses over and flushes to the backend!</li>
            </ol>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-3 glass-card shadow-lg">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-sm">
              <Sliders className="w-4 h-4" />
              <h3>3. Range Choke & Packet Loss</h3>
            </div>
            <ol className="text-xs text-slate-600 dark:text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
              <li>Drag the <strong>BLE Range</strong> slider down to 100px.</li>
              <li>Notice that devices become disconnected from each other.</li>
              <li>Increase <strong>Packet Loss</strong> to 60%.</li>
              <li>Inject a payment and observe hops failing probabilistically in the event stream.</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <Link to="/testing" className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold">
          ← Back to Testing
        </Link>
        <Link
          to="/team"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all shadow-md shadow-emerald-500/20"
        >
          <span>Next: Project Team</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
