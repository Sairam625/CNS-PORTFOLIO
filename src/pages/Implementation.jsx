import React, { useState } from "react";
import { sounds } from "../utils/sound";
import {
  Code2,
  FolderTree,
  Server,
  Terminal,
  FileCode,
  Copy,
  Check,
  ArrowRight,
  Database,
  ExternalLink
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Implementation() {
  const [selectedApiIndex, setSelectedApiIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const apiEndpoints = [
    {
      method: "GET",
      endpoint: "/api/server-key",
      summary: "Fetch Server RSA-2048 Public Key",
      description: "Allows simulated mobile sender devices to retrieve the server's public key for hybrid key wrapping.",
      request: "No body required",
      response: `{
  "publicKey": "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA0...",
  "algorithm": "RSA-2048 / OAEP-SHA256",
  "hybridScheme": "RSA-OAEP encrypts an AES-256-GCM session key"
}`,
      curl: "curl -X GET http://localhost:8080/api/server-key"
    },
    {
      method: "POST",
      endpoint: "/api/demo/send",
      summary: "Create and Inject Encrypted Payment",
      description: "Helper endpoint to construct an encrypted payment instruction and drop it into a virtual device queue.",
      request: `{
  "senderVpa": "alice@demo",
  "receiverVpa": "bob@demo",
  "amount": 500.00,
  "pin": "1111",
  "ttl": 5,
  "startDevice": "phone-alice"
}`,
      response: `{
  "packetId": "PKT-A894B2C1",
  "ciphertextPreview": "3AF1C98B042DE190... [564 bytes total]",
  "ttl": 5,
  "injectedAt": "phone-alice"
}`,
      curl: `curl -X POST http://localhost:8080/api/demo/send \\
  -H "Content-Type: application/json" \\
  -d '{"senderVpa":"alice@demo","receiverVpa":"bob@demo","amount":500.00,"pin":"1111","ttl":5,"startDevice":"phone-alice"}'`
    },
    {
      method: "POST",
      endpoint: "/api/bridge/ingest",
      summary: "THE Production Ingestion Gateway Endpoint",
      description: "The primary HTTPS endpoint that an internet-enabled bridge node hits when flushing queued mesh packets.",
      request: `{
  "ciphertext": "3AF1C98B...[Base64 Encrypted Packet]...7B4E",
  "bridgeNodeId": "phone-bridge",
  "hopCount": 3
}`,
      response: `{
  "status": "SETTLED",
  "transactionId": "TXN-7B29F4",
  "senderVpa": "alice@demo",
  "receiverVpa": "bob@demo",
  "amount": 500.00,
  "packetHash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  "settledAt": "2026-11-29T19:20:00Z"
}`,
      curl: `curl -X POST http://localhost:8080/api/bridge/ingest \\
  -H "Content-Type: application/json" \\
  -d '{"ciphertext":"[RAW_BASE64_PAYLOAD]","bridgeNodeId":"phone-bridge","hopCount":3}'`
    },
    {
      method: "POST",
      endpoint: "/api/mesh/gossip",
      summary: "Execute One Gossip Round in Simulator",
      description: "Iterates through all virtual devices, checks euclidean range, and forwards copies of held packets with decremented TTL.",
      request: "No body required",
      response: `{
  "gossipedRound": 4,
  "packetsPropagated": 3,
  "activeMeshNodes": 5
}`,
      curl: "curl -X POST http://localhost:8080/api/mesh/gossip"
    },
    {
      method: "GET",
      endpoint: "/api/accounts",
      summary: "Get All Account Balances",
      description: "Returns the real-time financial ledger balances from the H2/JPA database.",
      request: "No body required",
      response: `[
  { "vpa": "alice@demo", "name": "Alice Sharma", "balance": 4500.00 },
  { "vpa": "bob@demo", "name": "Bob Patil", "balance": 1500.00 },
  { "vpa": "carol@demo", "name": "Carol D'Souza", "balance": 2500.00 },
  { "vpa": "dave@demo", "name": "Dave Kulkarni", "balance": 500.00 }
]`,
      curl: "curl -X GET http://localhost:8080/api/accounts"
    }
  ];

  const currentApi = apiEndpoints[selectedApiIndex];

  const handleCopyCurl = () => {
    sounds.playClick();
    navigator.clipboard.writeText(currentApi.curl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Title */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-mono font-medium">
          <span>Software Engineering & Codebase Architecture</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white">
          Spring Boot Stack & REST API Specification
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Built on modern Java 17, Spring Boot 3, and Spring Data JPA. Zero external broker dependencies required — complete mesh simulation and H2 ledger run self-contained on a single machine.
        </p>
      </div>

      {/* Codebase Tree & Project Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Codebase Directory View (5 Cols) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-4 font-mono text-xs shadow-lg glass-card">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <span className="font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <FolderTree className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Project Package Tree</span>
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">Java / Spring Boot</span>
          </div>

          <pre className="text-[11px] text-slate-800 dark:text-slate-300 overflow-x-auto leading-relaxed">
{`upi-offline-mesh/
├── pom.xml (Java 17, Spring Boot 3.3)
├── mvnw / mvnw.cmd
└── src/main/java/com/demo/upimesh/
    ├── UpiMeshApplication.java
    ├── config/
    │   └── AppConfig.java (BCrypt, Schedulers)
    ├── controller/
    │   ├── ApiController.java (REST API surface)
    │   ├── DashboardController.java (Thymeleaf UI)
    │   └── MeshSimulationController.java (Lab APIs)
    ├── crypto/
    │   ├── HybridCryptoService.java (RSA + AES-GCM)
    │   └── ServerKeyHolder.java (PKCS#12 Keystore)
    ├── model/
    │   ├── Account.java (@Version Optimistic Lock)
    │   ├── AccountRepository.java
    │   ├── Transaction.java (Audit Ledger)
    │   ├── TransactionRepository.java
    │   ├── MeshPacket.java (TTL, Nonce, Envelope)
    │   ├── PaymentInstruction.java
    │   └── VirtualDevice.java (Mesh Device State)
    └── service/
        ├── DemoService.java (Account Seeder & Injector)
        ├── MeshSimulatorService.java (One-Hop Gossip)
        ├── MeshSimulationService.java (Extended Lab)
        ├── BridgeIngestionService.java (4G Gateway)
        ├── IdempotencyService.java (SHA-256 Claim)
        ├── PinService.java (BCrypt Verifier)
        └── SettlementService.java (@Transactional ACID)`}
          </pre>
        </div>

        {/* Right: Key Dependencies & Configuration (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950/70 space-y-4 glass-card shadow-lg">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Server className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>Core Application Properties (application.properties)</span>
            </h3>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-black/80 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-800 dark:text-slate-300 overflow-x-auto leading-relaxed">
{`# Server Configuration
server.port=8080

# Zero-Setup H2 In-Memory Database
spring.datasource.url=jdbc:h2:mem:upimesh
spring.datasource.driver-class-name=org.h2.Driver
spring.jpa.hibernate.ddl-auto=create-drop

# Idempotency & Freshness Sliding Windows
upi.mesh.idempotency-ttl-seconds=86400
upi.mesh.packet-max-age-seconds=86400

# Persistent RSA Keystore Location
upi.keystore.path=keystore/upi-server.p12
upi.keystore.password=\${UPI_KEYSTORE_PASSWORD}`}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">Database Engine:</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">H2 In-Memory</span>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Zero external database installation required.</p>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span className="text-slate-500 dark:text-slate-400 block text-[10px]">PIN Hashing:</span>
              <span className="text-cyan-600 dark:text-cyan-400 font-bold">BCrypt (Work Factor 10)</span>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Passwords never stored in plaintext.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive REST API Reference Explorer */}
      <div className="space-y-4">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            API Documentation
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-1">
            Interactive REST Endpoint Explorer
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Browse request formats, response payloads, and ready-to-run cURL commands for each backend route.
          </p>
        </div>

        {/* Endpoint Selector Tabs */}
        <div className="flex flex-wrap gap-2">
          {apiEndpoints.map((api, idx) => {
            const isSelected = idx === selectedApiIndex;
            return (
              <button
                key={api.endpoint}
                onClick={() => {
                  sounds.playClick();
                  setSelectedApiIndex(idx);
                }}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs border flex items-center gap-2 cursor-pointer transition-all ${
                  isSelected
                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold shadow-sm"
                    : "bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <span
                  className={`px-1 py-0.2 rounded text-[9px] font-bold ${
                    api.method === "POST" ? "bg-blue-500/20 text-blue-600 dark:text-blue-400" : "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                  }`}
                >
                  {api.method}
                </span>
                <span>{api.endpoint}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Endpoint Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-6 space-y-4 glass-card shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-xs font-bold font-mono bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                  {currentApi.method}
                </span>
                <span className="font-mono font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  {currentApi.endpoint}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{currentApi.description}</p>
            </div>

            <button
              onClick={handleCopyCurl}
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono flex items-center gap-1.5 self-start sm:self-auto cursor-pointer transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 font-bold" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied cURL!" : "Copy cURL"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-mono text-xs">
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                Request Payload:
              </span>
              <pre className="p-3 bg-slate-50 dark:bg-black/80 rounded-xl border border-slate-200 dark:border-slate-800/80 text-[11px] text-slate-800 dark:text-slate-300 overflow-x-auto leading-relaxed">
                {currentApi.request}
              </pre>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                Response JSON (200 OK):
              </span>
              <pre className="p-3 bg-slate-50 dark:bg-black/80 rounded-xl border border-slate-200 dark:border-slate-800/80 text-[11px] text-emerald-600 dark:text-emerald-400 overflow-x-auto leading-relaxed">
                {currentApi.response}
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <Link to="/attacks" className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold">
          ← Back to Attacks
        </Link>
        <Link
          to="/testing"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all shadow-md shadow-emerald-500/20"
        >
          <span>Next: Concurrency & Testing</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
