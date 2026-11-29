import React from "react";
import {
  Bug,
  ShieldAlert,
  ShieldCheck,
  AlertOctagon,
  ArrowRight,
  Lock,
  RotateCcw,
  CheckCircle2,
  Terminal
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Attacks() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Title */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-mono font-medium">
          <span>Adversarial Testing & Threat Modeling</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white">
          Security Threat Modeling & Attack Defences
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Because intermediate devices in an ad-hoc mesh are inherently untrusted, our protocol is architected to withstand active payload tampering, packet replays, timing manipulation, and invalid financial logic.
        </p>
      </div>

      {/* Threat Modeling Matrix & Why Classic Exploits Fail */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Threat Analysis
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-1">
            Why Classical Cryptographic Vulnerabilities Fail Against Our System
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-3 glass-card shadow-lg">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>1. Padding Oracle Attacks (Immune)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Classical CBC-mode implementations suffer from Bleichenbacher / Vaudenay padding oracle vulnerabilities where error messages reveal ciphertext byte boundaries. 
            </p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-mono">
              <strong>Our Defense:</strong> We use AES-GCM (a stream cipher mode using CTR + GMAC) which uses zero ciphertext padding, alongside RSA-OAEP which has mathematical proofs of resistance to chosen-ciphertext attacks (IND-CCA2).
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-3 glass-card shadow-lg">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>2. CBC Bit-Flipping Attacks (Immune)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              In unauthenticated CBC encryption, flipping bit k in ciphertext block i produces a predictable bit flip in plaintext block i+1, enabling attackers to alter transaction amounts unnoticed.
            </p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-mono">
              <strong>Our Defense:</strong> The 128-bit Galois Message Authentication Code (GMAC) authenticates every bit of ciphertext. Any bit mutation invalidates the polynomial tag check during decryption.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-3 glass-card shadow-lg">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>3. Race-Condition Multi-Bridge Ingestion (Immune)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              When a payment gossips through the mesh, three different bridge devices might step outside simultaneously and submit the identical packet at the exact same millisecond.
            </p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-mono">
              <strong>Our Defense:</strong> Atomic ConcurrentHashMap.putIfAbsent() memory claims combined with an H2/SQL unique index on the packet_hash column guarantee that exactly one thread succeeds while concurrent threads receive DUPLICATE_DROPPED.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-3 glass-card shadow-lg">
            <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>4. Double-Spending via Disconnected Clones (Deferred Rejection)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              A malicious sender with only ₹500 could generate a ₹500 payment to Bob, and another ₹500 payment to Carol while disconnected in the basement.
            </p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-mono">
              <strong>Our Defense:</strong> The backend processes instructions in transactional arrival order. The first payment settles successfully; the second fails with INSUFFICIENT_BALANCE during core ledger execution.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <Link to="/workflow" className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold">
          ← Back to Transaction Workflow
        </Link>
        <Link
          to="/implementation"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all shadow-md shadow-emerald-500/20"
        >
          <span>Next: Implementation & APIs</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
