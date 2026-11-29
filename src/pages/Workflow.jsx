import React, { useState } from "react";
import { sounds } from "../utils/sound";
import {
  Cpu,
  Lock,
  Radio,
  UploadCloud,
  Hash,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  Play,
  RotateCcw,
  IndianRupee,
  Server
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Workflow() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  const steps = [
    {
      step: 1,
      title: "Offline Payment Creation & PIN Verification",
      actor: "Sender Device (phone-alice)",
      environment: "Zero Internet (Basement)",
      icon: IndianRupee,
      color: "emerald",
      summary: "Alice enters Bob's VPA (bob@demo), ₹500 amount, and her 4-digit UPI PIN (1111).",
      details: "In a real Android client, the UPI app verifies the PIN hash against the hardware-backed Android Keystore or signs the transaction with the device's hardware token. A unique UUID nonce and signedAt ISO timestamp are appended to the payload to guarantee global uniqueness.",
      codeSnippet: `// DemoService.java: Simulated mobile device creates instruction
PaymentInstruction instruction = new PaymentInstruction(
    senderVpa, receiverVpa, amount,
    pinService.hashPin(pin),
    UUID.randomUUID().toString(), // Fresh nonce
    Instant.now()                 // signedAt timestamp
);`
    },
    {
      step: 2,
      title: "Hybrid Envelope Packaging (RSA + AES)",
      actor: "Sender Device Cryptography Engine",
      environment: "Offline RAM",
      icon: Lock,
      color: "cyan",
      summary: "The payment instruction is encrypted using AES-256-GCM and wrapped with RSA-OAEP.",
      details: "A single-use 256-bit AES key and 12-byte IV are created. The JSON instruction is encrypted with AES-GCM (producing ciphertext + 128-bit authentication tag). The AES key is encrypted with the Bank Server's public RSA key. The output is bundled with initial TTL=5 into a MeshPacket.",
      codeSnippet: `// HybridCryptoService.java: Hybrid packaging
String ciphertext = crypto.encrypt(instruction, serverKey.getPublicKey());
MeshPacket packet = new MeshPacket(UUID.randomUUID().toString(), ciphertext, 5);
mesh.inject("phone-alice", packet);`
    },
    {
      step: 3,
      title: "Ad-Hoc Mesh Gossip & TTL Decrement",
      actor: "Intermediate Nodes (phone-stranger1, 2, 3)",
      environment: "Untrusted Peer Bluetooth Mesh",
      icon: Radio,
      color: "blue",
      summary: "Encrypted packets propagate across nearby virtual phones using one-hop gossiping.",
      details: "Devices exchange packets with reachable neighbors (distance ≤ 180px). Each forwarding operation decrements the packet's Time-To-Live (TTL). Untrusted carriers hold raw binary ciphertext; they have zero cryptographic access to the recipient VPA or rupee amount.",
      codeSnippet: `// MeshSimulatorService.java: Gossip propagation
for (VirtualDevice u : devices.values()) {
    for (VirtualDevice v : devices.values()) {
        if (isReachable(u, v) && u.hasPackets()) {
            v.receivePacket(u.gossipPacket()); // TTL decremented by 1
        }
    }
}`
    },
    {
      step: 4,
      title: "4G Bridge Gateway Uplink",
      actor: "Bridge Node (phone-bridge)",
      environment: "Cellular 4G/5G Coverage Boundary",
      icon: UploadCloud,
      color: "purple",
      summary: "A phone holding the mesh packet enters cellular coverage and flushes it to the backend.",
      details: "The bridge node acts as a courier. When internet becomes available, it invokes the backend HTTPS REST endpoint /api/bridge/ingest. Even if multiple bridges upload the identical packet concurrently, the core banking system handles it safely.",
      codeSnippet: `// BridgeIngestionService.java: Receiving bridge upload
@PostMapping("/api/bridge/ingest")
public ResponseEntity<?> ingestPacket(@RequestBody IngestRequest req) {
    return ResponseEntity.ok(bridgeService.process(req.packet, req.bridgeNodeId));
}`
    },
    {
      step: 5,
      title: "Pre-Decryption Idempotency Hash Claim",
      actor: "Banking Core (IdempotencyService)",
      environment: "Bank Core Data Center",
      icon: Hash,
      color: "amber",
      summary: "Computes SHA-256 of raw ciphertext to block duplicates in O(1) time without RSA overhead.",
      details: "To defend against duplicate relay attacks and DoS CPU exhaustion, the backend computes SHA-256 over the ciphertext before decryption. It attempts an atomic putIfAbsent() in the concurrent idempotency cache. If already seen, the packet is instantly dropped.",
      codeSnippet: `// IdempotencyService.java: O(1) Pre-decryption filter
String packetHash = sha256Hex(packet.getCiphertext());
if (!idempotencyCache.claim(packetHash)) {
    log.info("Duplicate packet hash detected: {}", packetHash);
    return DuplicateDroppedResult; // Zero redundant RSA CPU cost
}`
    },
    {
      step: 6,
      title: "Decryption, AEAD Tag & Freshness Verification",
      actor: "Banking Core (HybridCryptoService)",
      environment: "Bank HSM / Keyholder",
      icon: ShieldCheck,
      color: "rose",
      summary: "Unwraps AES key with server private key, verifies AEAD auth tag, and checks max age.",
      details: "The server un-wraps the AES key using its RSA private key from the PKCS#12 keystore. AES-GCM decrypts the payload; any tampering throws AEADBadTagException. Next, the signedAt timestamp is validated against the 86,400-second freshness window.",
      codeSnippet: `// BridgeIngestionService.java: Crypto & Freshness check
PaymentInstruction instruction = crypto.decrypt(packet.getCiphertext());
if (Instant.now().getEpochSecond() - instruction.getSignedAt().getEpochSecond() > 86400) {
    throw new ExpiredPacketException("Instruction freshness window exceeded");
}`
    },
    {
      step: 7,
      title: "Atomic ACID Ledger Debit & Credit Settlement",
      actor: "SettlementService (H2 / PostgreSQL Database)",
      environment: "Transactional Database Core",
      icon: CheckCircle2,
      color: "emerald",
      summary: "Performs atomic debit from Alice and credit to Bob under @Transactional isolation.",
      details: "The SettlementService executes within a Spring @Transactional boundary. It checks account balance and enforces the ₹25,000 daily limit. The Account entity utilizes @Version optimistic locking to prevent lost updates or concurrent balance corruption.",
      codeSnippet: `// SettlementService.java: ACID Debit & Credit
@Transactional
public Transaction settle(PaymentInstruction instruction, String packetHash) {
    Account sender = accounts.findByVpaForUpdate(instruction.getSenderVpa()).orElseThrow();
    Account receiver = accounts.findById(instruction.getReceiverVpa()).orElseThrow();
    
    sender.debit(instruction.getAmount());
    receiver.credit(instruction.getAmount());
    return txRepo.save(new Transaction(sender, receiver, amount, packetHash, "SETTLED"));
}`
    }
  ];

  const handleNext = () => {
    sounds.playClick();
    setCurrentStepIndex((prev) => (prev + 1) % steps.length);
  };

  const currentStep = steps[currentStepIndex];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Title */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-medium">
          <span>Complete Payment Lifecycle</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white">
          7-Stage Transaction Processing Workflow
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          From local cryptographic signature generation inside a disconnected basement to multi-hop peer relaying and atomic core banking reconciliation.
        </p>
      </div>

      {/* Stepper Navigation Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {steps.map((st, idx) => {
          const isCurrent = idx === currentStepIndex;
          const isCompleted = idx < currentStepIndex;
          return (
            <button
              key={st.step}
              onClick={() => {
                sounds.playClick();
                setCurrentStepIndex(idx);
              }}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isCurrent
                  ? "bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold shadow-lg shadow-emerald-500/10"
                  : isCompleted
                  ? "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white shadow-sm"
                  : "bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-900 text-slate-400 dark:text-slate-600 hover:text-slate-700 dark:hover:text-slate-400"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                <span>Stage 0{st.step}</span>
                {isCompleted && <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓</span>}
              </div>
              <div className="text-xs truncate font-display font-medium">{st.title}</div>
            </button>
          );
        })}
      </div>

      {/* Current Step Detailed Breakdown */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 sm:p-8 space-y-6 glass-card shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center font-mono">
                {currentStep.step}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 dark:text-white">
                {currentStep.title}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 dark:text-slate-400 pt-1">
              <span><strong>Actor:</strong> {currentStep.actor}</span>
              <span>·</span>
              <span><strong>Environment:</strong> {currentStep.environment}</span>
            </div>
          </div>

          <button
            onClick={handleNext}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 self-start sm:self-auto cursor-pointer transition-all shadow-md shadow-emerald-500/20"
          >
            <span>{currentStepIndex === steps.length - 1 ? "Restart Cycle" : "Next Stage"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Narrative & Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block">
                Executive Stage Summary
              </span>
              <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                {currentStep.summary}
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                Technical Mechanism & Security Guarantees
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {currentStep.details}
              </p>
            </div>
          </div>

          {/* Code Viewer for this Stage */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
              Spring Boot Code Implementation
            </span>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-black/80 border border-slate-200 dark:border-slate-800 font-mono text-[11px] text-slate-800 dark:text-slate-300 overflow-x-auto leading-relaxed shadow-inner">
              <pre>{currentStep.codeSnippet}</pre>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <Link to="/security" className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold">
          ← Back to Cryptography
        </Link>
        <Link
          to="/attacks"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all shadow-md shadow-emerald-500/20"
        >
          <span>Next: Attack Demonstrations</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
