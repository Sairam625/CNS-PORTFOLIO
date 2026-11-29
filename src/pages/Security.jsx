import React from "react";
import {
  Lock,
  Key,
  ShieldCheck,
  Hash,
  Clock,
  Database,
  ArrowRight,
  FileCode,
  AlertTriangle,
  Server
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Security() {
  const cryptoMechanisms = [
    {
      title: "1. Hybrid Encryption (RSA-OAEP + AES-256-GCM)",
      tag: "Confidentiality + Authenticity",
      icon: Lock,
      color: "emerald",
      whyNeeded: "RSA-2048 can encrypt a maximum of 245 bytes using OAEP-SHA256 padding. A complete PaymentInstruction JSON with VPAs, amounts, nonces, and signatures exceeds this limit.",
      howItWorks: "The sender generates a fresh 256-bit AES symmetric key and 12-byte IV per packet. The JSON is encrypted using AES-GCM (fast, authenticated). Only the 256-bit AES key is encrypted with the Bank Server's RSA-2048 public key using OAEP padding."
    },
    {
      title: "2. AES-GCM AEAD Tag Verification (128-bit Tag)",
      tag: "Tamper Detection",
      icon: ShieldCheck,
      color: "cyan",
      whyNeeded: "Untrusted intermediate phones hold and forward packets. Attackers could attempt bit-flipping attacks to modify the ₹500 amount to ₹50,000.",
      howItWorks: "AES-GCM computes a 128-bit authentication tag over the ciphertext and authenticated data. If an adversary modifies a single bit in the wire envelope, Java's Cipher.doFinal() immediately throws AEADBadTagException and aborts processing."
    },
    {
      title: "3. Pre-Decryption SHA-256 Idempotency Hashing",
      tag: "CPU Protection & Deduplication",
      icon: Hash,
      color: "amber",
      whyNeeded: "RSA private-key decryption is computationally expensive. An adversary could flood the bridge with duplicate copies of valid packets to induce a Denial-of-Service (DoS) CPU exhaustion.",
      howItWorks: "The backend computes the SHA-256 digest of the raw base64 ciphertext BEFORE initiating decryption. It performs an atomic putIfAbsent() in the ConcurrentHashMap idempotency cache. Duplicate packets are rejected in O(1) time without triggering RSA decryption."
    },
    {
      title: "4. Timestamp-Based Freshness Window (86,400s)",
      tag: "Replay Window Protection",
      icon: Clock,
      color: "indigo",
      whyNeeded: "Packets floating indefinitely in dead queues could settle weeks later when account balances or user intents have changed.",
      howItWorks: "Each instruction embeds a signedAt ISO instant. The BridgeIngestionService checks: Instant.now() - signedAt <= 86,400s (24 hours). Stale instructions are rejected before ledger debit."
    },
    {
      title: "5. Persistent PKCS#12 Server Keystore",
      tag: "Server Keypair Management",
      icon: Server,
      color: "purple",
      whyNeeded: "Generating fresh RSA keys on every server restart would invalidate all in-flight offline packets generated prior to the restart.",
      howItWorks: "The server RSA-2048 keypair is securely loaded from a password-protected PKCS#12 keystore (keystore/upi-server.p12). The private key never leaves the banking core, while the public key is exposed via /api/server-key."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Title */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-xs font-mono font-medium">
          <span>Cryptographic Primitives & Principles</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white">
          Hybrid Cryptography & Cryptographic Defenses
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          How our architecture ensures zero confidentiality loss across untrusted peer hops, instantaneous tamper detection, and zero redundant CPU consumption using bank-grade cryptographic protocols.
        </p>
      </div>

      {/* 5 Deep-Dive Cryptographic Mechanisms */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Core Design Patterns
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-1">
            Five Defense-in-Depth Security Pillars
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cryptoMechanisms.map((mech, i) => {
            const Icon = mech.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-3 glass-card shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {mech.title}
                    </h3>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {mech.tag}
                  </span>
                </div>

                <div className="space-y-2 pt-2 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 block mb-1">
                      The Engineering Problem:
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{mech.whyNeeded}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                      The Cryptographic Solution:
                    </span>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{mech.howItWorks}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Java Code Excerpt from HybridCryptoService.java */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-3 font-mono text-xs glass-card shadow-lg">
        <div className="flex items-center justify-between text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <FileCode className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="font-semibold text-slate-900 dark:text-white">HybridCryptoService.java (Core Java Implementation)</span>
          </div>
          <span className="text-[10px] bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
            Spring Boot Service
          </span>
        </div>

        <pre className="text-[11px] text-slate-800 dark:text-slate-300 overflow-x-auto leading-relaxed p-3 bg-slate-50 dark:bg-black/60 rounded-xl border border-slate-200 dark:border-slate-800">
{`// 1. Generate one-time 256-bit AES key & 12-byte IV per transaction
KeyGenerator kg = KeyGenerator.getInstance("AES");
kg.init(256);
SecretKey aesKey = kg.generateKey();

byte[] iv = new byte[12];
rng.nextBytes(iv);

// 2. Encrypt payment instruction with AES-GCM (128-bit auth tag)
Cipher aes = Cipher.getInstance("AES/GCM/NoPadding");
aes.init(Cipher.ENCRYPT_MODE, aesKey, new GCMParameterSpec(128, iv));
byte[] aesCiphertext = aes.doFinal(plaintext);

// 3. Encrypt AES session key with Server RSA-2048 public key (OAEP-SHA256)
Cipher rsa = Cipher.getInstance("RSA/ECB/OAEPWithSHA-256AndMGF1Padding");
OAEPParameterSpec oaep = new OAEPParameterSpec("SHA-256", "MGF1", MGF1ParameterSpec.SHA256, PSource.PSpecified.DEFAULT);
rsa.init(Cipher.ENCRYPT_MODE, serverPublicKey, oaep);
byte[] encryptedAesKey = rsa.doFinal(aesKey.getEncoded());`}
        </pre>
      </div>

      {/* Navigation Footer */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <Link to="/architecture" className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold">
          ← Back to Architecture
        </Link>
        <Link
          to="/workflow"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all shadow-md shadow-emerald-500/20"
        >
          <span>Next: Transaction Workflow</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
