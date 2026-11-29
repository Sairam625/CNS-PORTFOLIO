import React, { useState } from "react";
import { sounds } from "../utils/sound";
import confetti from "canvas-confetti";
import {
  Lock,
  Unlock,
  Key,
  ShieldAlert,
  ShieldCheck,
  RefreshCw,
  Copy,
  Check,
  Zap,
  IndianRupee,
  Cpu,
  ArrowRight
} from "lucide-react";

export default function InteractiveCryptoLab() {
  const [sender, setSender] = useState("alice@demo");
  const [receiver, setReceiver] = useState("bob@demo");
  const [sender, setSender] = useState("sairam@demo");
  const [receiver, setReceiver] = useState("prateek@demo");
  const [amount, setAmount] = useState("500");
  const [pin, setPin] = useState("1111");

  const [isEncrypted, setIsEncrypted] = useState(false);
  const [packet, setPacket] = useState(null);
  const [tampered, setTampered] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);
  const [copied, setCopied] = useState(false);

  // Helper to generate realistic hex
  const randomHex = (len) => {
    const chars = "0123456789ABCDEF";
    let res = "";
    for (let i = 0; i < len; i++) res += chars[Math.floor(Math.random() * 16)];
    return res;
  };

  const handleEncrypt = () => {
    sounds.playClick();
    const nonce = "e7b9" + randomHex(8).toLowerCase() + "-4a12";
    const timestamp = new Date().toISOString();
    const aesKey = randomHex(64); // 256-bit key
    const iv = randomHex(24); // 96-bit IV
    const rsaWrappedKey = "3A" + randomHex(510); // 256 bytes RSA key
    const ciphertextBody = "84B2" + randomHex(120);
    const authTag = "D788" + randomHex(28); // 128-bit tag
    const wireCiphertext = `${rsaWrappedKey}${iv}${ciphertextBody}${authTag}`;
    const sha256Hash = "a72f" + randomHex(60).toLowerCase();

    const newPacket = {
      packetId: "PKT-" + randomHex(8),
      sender,
      receiver,
      amount: parseFloat(amount) || 0,
      pinHash: "$2a$10$wKz0b9f.x9Z..." + pin.slice(-2),
      nonce,
      timestamp,
      aesKey,
      iv,
      rsaWrappedKey,
      ciphertextBody,
      authTag,
      wireCiphertext,
      sha256Hash,
      ttl: 5
    };

    setPacket(newPacket);
    setIsEncrypted(true);
    setTampered(false);
    setVerificationResult(null);
  };

  const handleTamperBit = () => {
    sounds.playAlert();
    if (!packet) return;
    setTampered(true);
    // Flip a bit in the authentication tag
    const lastByte = packet.authTag.slice(-2);
    const flippedByte = lastByte === "1F" ? "2A" : "1F";
    const tamperedTag = packet.authTag.slice(0, -2) + flippedByte;
    const tamperedWire = packet.wireCiphertext.slice(0, -2) + flippedByte;

    setPacket({
      ...packet,
      authTag: tamperedTag,
      wireCiphertext: tamperedWire
    });

    setVerificationResult({
      success: false,
      title: "AEADBadTagException: Tag mismatch!",
      message: "AES-256-GCM authentication failed! The 128-bit integrity tag did not match the computed digest. The backend dropped the packet before touching the financial database.",
      type: "TAMPER_DETECTED"
    });
  };

  const handleVerify = () => {
    if (!packet) return;
    if (tampered) {
      sounds.playAlert();
      setVerificationResult({
        success: false,
        title: "Decryption Rejected by Server",
        message: "AEAD authentication tag mismatch. Intermediate nodes cannot forge or modify payment amounts.",
        type: "TAMPER_DETECTED"
      });
      return;
    }

    sounds.playPaySuccess();
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#10B981", "#06B6D4", "#F59E0B"]
      });
    } catch (e) { }

    setVerificationResult({
      success: true,
      title: "Decryption & Integrity Check Passed!",
      message: `Verified: ${packet.sender} transferred ₹${packet.amount.toFixed(2)} to ${packet.receiver}. SHA-256 hash claimed in idempotency cache. ACID ledger balance committed.`,
      type: "SETTLED"
    });
  };

  const copyWire = () => {
    if (!packet) return;
    navigator.clipboard.writeText(packet.wireCiphertext);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 shadow-2xl glass-card text-slate-900 dark:text-white">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-emerald-500" />
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Interactive Cryptography Laboratory
            </h3>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Experience real-time RSA-OAEP + AES-256-GCM hybrid encryption, wire encoding, and tampering verification.
          </p>
        </div>

        <button
          onClick={handleEncrypt}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Generate Encrypted Packet</span>
        </button>
      </div>

      {/* Input Parameters Form */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-6 border-b border-slate-800/80">
        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1.5">
            Sender Account (VPA)
          </label>
          <select
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
          >
            <option value="alice@demo">alice@demo (₹5,000.00)</option>
            <option value="bob@demo">bob@demo (₹1,000.00)</option>
            <option value="carol@demo">carol@demo (₹2,500.00)</option>
            <option value="sairam@demo">sairam@demo - Sairam H (₹5,000.00)</option>
            <option value="prateek@demo">prateek@demo - Prateek S (₹1,000.00)</option>
            <option value="mahanth@demo">mahanth@demo - Mahanth H (₹2,500.00)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1.5">
            Receiver Account (VPA)
          </label>
          <select
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
          >
            <option value="bob@demo">bob@demo (Merchant)</option>
            <option value="carol@demo">carol@demo (Peer)</option>
            <option value="dave@demo">dave@demo (Peer)</option>
            <option value="alice@demo">alice@demo</option>
            <option value="prateek@demo">prateek@demo (Merchant / Prateek S)</option>
            <option value="mahanth@demo">mahanth@demo (Peer / Mahanth H)</option>
            <option value="veeresh@demo">veeresh@demo (Peer / Veeresh H)</option>
            <option value="bhavana@demo">bhavana@demo (Bridge / Bhavana K)</option>
            <option value="sairam@demo">sairam@demo (Sairam H)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1.5">
            Payment Amount (₹ INR)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-2 text-xs text-slate-500 font-bold">₹</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-7 pr-3 py-2 text-xs font-mono font-bold text-emerald-400 focus:outline-none focus:border-emerald-500"
              placeholder="500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1.5">
            UPI PIN (BCrypt Hashed)
          </label>
          <input
            type="password"
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white tracking-widest focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Cryptographic Pipeline State */}
      {packet ? (
        <div className="py-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Step 1: Plaintext JSON */}
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 mb-2 font-semibold">
                <span>1. Plaintext JSON Payload</span>
                <span className="text-[10px] text-amber-400">Sender RAM Only</span>
              </div>
              <pre className="text-[11px] text-slate-300 overflow-x-auto leading-relaxed p-2 bg-slate-900/60 rounded">
                {`{
  "senderVpa": "${packet.sender}",
  "receiverVpa": "${packet.receiver}",
  "amount": ${packet.amount.toFixed(2)},
  "pinHash": "${packet.pinHash}",
  "nonce": "${packet.nonce}",
  "signedAt": "${packet.timestamp}"
}`}
              </pre>
            </div>

            {/* Step 2: Hybrid Keys */}
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 font-mono text-xs space-y-2.5">
              <div className="flex items-center justify-between text-slate-400 font-semibold">
                <span>2. Key Encapsulation</span>
                <span className="text-[10px] text-blue-400">RSA-2048 OAEP</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Ephemeral AES-256 Key:</span>
                <span className="text-[10px] text-amber-300 break-all block">{packet.aesKey.slice(0, 32)}...</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">12-Byte GCM IV:</span>
                <span className="text-[10px] text-cyan-300 break-all block">{packet.iv}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 block">Pre-Decryption SHA-256 Hash:</span>
                <span className="text-[10px] text-emerald-400 break-all block">{packet.sha256Hash.slice(0, 32)}...</span>
              </div>
            </div>

            {/* Step 3: Wire Envelope */}
            <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/60 font-mono text-xs space-y-2">
              <div className="flex items-center justify-between text-slate-400 font-semibold">
                <span>3. Wire Ciphertext</span>
                <button
                  onClick={copyWire}
                  className="text-[10px] text-emerald-400 hover:underline flex items-center gap-1"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? "Copied!" : "Copy Hex"}</span>
                </button>
              </div>
              <div className="p-2 bg-black/60 rounded text-[10px] text-slate-300 break-all h-28 overflow-y-auto leading-relaxed border border-slate-800/80">
                <span className="text-blue-400">{packet.rsaWrappedKey.slice(0, 48)}...</span>
                <span className="text-amber-400">{packet.iv}</span>
                <span className="text-emerald-400">{packet.ciphertextBody.slice(0, 48)}...</span>
                <span className={tampered ? "text-rose-400 font-bold underline" : "text-purple-400"}>
                  {packet.authTag}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 italic">
                Blue = RSA Key (256B) · Amber = IV (12B) · Green = Payload · Purple = GCM Tag (16B)
              </p>
            </div>
          </div>

          {/* Action Sandbox Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleTamperBit}
                className="px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <span>Simulate 1-Bit Ciphertext Tampering</span>
              </button>

              <button
                onClick={handleVerify}
                className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Decrypt & Settle at Backend</span>
              </button>
            </div>

            <button
              onClick={handleEncrypt}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset Keypair & Nonce</span>
            </button>
          </div>

          {/* Verification Result Notification */}
          {verificationResult && (
            <div
              className={`p-4 rounded-xl border animate-in fade-in duration-200 ${verificationResult.success
                ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-200"
                : "bg-rose-950/40 border-rose-500/50 text-rose-200"
                }`}
            >
              <div className="flex items-start gap-3">
                {verificationResult.success ? (
                  <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <h4 className="font-semibold text-sm font-display">
                    {verificationResult.title}
                  </h4>
                  <p className="text-xs leading-relaxed opacity-90">
                    {verificationResult.message}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="py-12 text-center text-slate-500">
          <Lock className="w-8 h-8 mx-auto mb-2 opacity-40 text-emerald-400" />
          <p className="text-xs font-mono">
            Click "Generate Encrypted Packet" to launch the hybrid crypto simulator.
          </p>
        </div>
      )}
    </div>
  );
}
