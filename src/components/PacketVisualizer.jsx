import React, { useState } from "react";
import { Lock, Key, Shield, Hash, Clock, ArrowRight, Layers } from "lucide-react";

export default function PacketVisualizer({ customPayload }) {
  const [activeSegment, setActiveSegment] = useState("rsa");

  const segments = [
    {
      id: "rsa",
      name: "RSA-OAEP Encrypted Key",
      size: "256 Bytes",
      color: "from-blue-600 to-indigo-600",
      border: "border-blue-500/50",
      text: "text-blue-400",
      description: "Ephemeral 256-bit AES session key encrypted with the Bank Server's RSA-2048 public key using OAEP padding (SHA-256 + MGF1). Intermediate devices cannot decrypt this.",
      sampleHex: "3A F1 C9 8B 04 2D E1 90 ... [256 bytes total] ... 7B 4E"
    },
    {
      id: "iv",
      name: "AES-GCM Initialization Vector",
      size: "12 Bytes (96-bit)",
      color: "from-amber-600 to-orange-600",
      border: "border-amber-500/50",
      text: "text-amber-400",
      description: "Cryptographically secure random IV generated per transaction via SecureRandom(). Ensures identical payment instructions produce completely distinct ciphertexts.",
      sampleHex: "9E 2A F0 11 D4 C8 B3 67 02 1A FF 54"
    },
    {
      id: "ciphertext",
      name: "AES-256-GCM Ciphertext",
      size: "~280 Bytes",
      color: "from-emerald-600 to-teal-600",
      border: "border-emerald-500/50",
      text: "text-emerald-400",
      description: "Encrypted JSON payload containing sender VPA, receiver VPA, amount in ₹, hashed PIN, signedAt timestamp, and UUID nonce.",
      sampleHex: "84 B2 10 EE 79 31 C2 99 ... [AES-GCM encrypted JSON] ... C1"
    },
    {
      id: "tag",
      name: "GCM Authentication Tag",
      size: "16 Bytes (128-bit)",
      color: "from-rose-600 to-pink-600",
      border: "border-rose-500/50",
      text: "text-rose-400",
      description: "AEAD integrity tag computed over ciphertext and AAD. Any single-bit tampering during mesh hopping causes immediate decryption failure.",
      sampleHex: "D7 88 41 A3 BE 09 CC 21 5F 14 B0 9C 33 2A 7E 1F"
    }
  ];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 shadow-xl glass-card text-slate-900 dark:text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
              Mesh Packet Wire Anatomy (Base64 Binary Layout)
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Standard hybrid cryptographic envelope transported across untrusted Bluetooth mesh hops.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold self-start sm:self-auto">
          Total: ~564 Bytes
        </span>
      </div>

      {/* Visual Binary Bar */}
      <div className="grid grid-cols-12 gap-1.5 p-2 bg-slate-100 dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-[11px] mb-6">
        <button
          onClick={() => setActiveSegment("rsa")}
          className={`col-span-5 p-2.5 rounded-lg border text-center transition-all ${activeSegment === "rsa"
            ? "bg-blue-500/20 border-blue-400 text-blue-300 font-bold shadow-lg shadow-blue-500/10"
            : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
        >
          <div className="truncate">RSA-OAEP Key</div>
          <div className="text-[9px] opacity-75">256 B</div>
        </button>

        <button
          onClick={() => setActiveSegment("iv")}
          className={`col-span-2 p-2.5 rounded-lg border text-center transition-all ${activeSegment === "iv"
            ? "bg-amber-500/20 border-amber-400 text-amber-300 font-bold shadow-lg shadow-amber-500/10"
            : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
        >
          <div className="truncate">GCM IV</div>
          <div className="text-[9px] opacity-75">12 B</div>
        </button>

        <button
          onClick={() => setActiveSegment("ciphertext")}
          className={`col-span-3 p-2.5 rounded-lg border text-center transition-all ${activeSegment === "ciphertext"
            ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold shadow-lg shadow-emerald-500/10"
            : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
        >
          <div className="truncate">Ciphertext</div>
          <div className="text-[9px] opacity-75">~280 B</div>
        </button>

        <button
          onClick={() => setActiveSegment("tag")}
          className={`col-span-2 p-2.5 rounded-lg border text-center transition-all ${activeSegment === "tag"
            ? "bg-rose-500/20 border-rose-400 text-rose-300 font-bold shadow-lg shadow-rose-500/10"
            : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
        >
          <div className="truncate">AEAD Tag</div>
          <div className="text-[9px] opacity-75">16 B</div>
        </button>
      </div>

      {/* Selected Segment Deep Dive */}
      {(() => {
        const seg = segments.find(s => s.id === activeSegment);
        return (
          <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 space-y-3">
            <div className="flex items-center justify-between">
              <span className={`text-sm font-semibold font-display ${seg.text}`}>
                {seg.name} ({seg.size})
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                Segment #{segments.findIndex(s => s.id === activeSegment) + 1} of 4
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {seg.description}
            </p>

            <div className="p-2.5 rounded-lg bg-black/60 border border-slate-800/80 font-mono text-xs text-slate-300 break-all select-all">
              <span className="text-slate-500 mr-2">$wire:</span>
              <span className={seg.text}>{seg.sampleHex}</span>
            </div>
          </div>
        );
      })()}

      {/* Packet Metadata Envelope */}
      <div className="mt-4 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px] font-mono">
        <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/60">
          <span className="text-slate-500 block">Packet ID:</span>
          <span className="text-emerald-400 font-semibold truncate block">PKT-94A2F801</span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/60">
          <span className="text-slate-500 block">Initial TTL:</span>
          <span className="text-amber-400 font-semibold block">5 Hops</span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/60">
          <span className="text-slate-500 block">Deduplication:</span>
          <span className="text-cyan-400 font-semibold block">SHA-256 Hash</span>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-950/40 border border-slate-800/60">
          <span className="text-slate-500 block">Freshness Window:</span>
          <span className="text-indigo-400 font-semibold block">86,400s (24h)</span>
        </div>
      </div>
    </div>
  );
}
