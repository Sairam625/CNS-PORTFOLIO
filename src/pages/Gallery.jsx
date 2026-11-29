import React, { useState, useEffect } from "react";
import {
  Image,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  ShieldCheck,
  Radio,
  Lock,
  UploadCloud,
  CheckCircle2,
  Layers,
  Sparkles
} from "lucide-react";

export default function Gallery() {
  const screenshots = [
    {
      id: 1,
      figure: "Figure A.1",
      title: "Dashboard: Initial State with Devices and Account Balances",
      category: "Dashboard",
      icon: Layers,
      src: `${import.meta.env.BASE_URL}assets/screenshots/screenshot-1.png`,
      altSrc: `${import.meta.env.BASE_URL}assets/screenshots/image.png`,
      badge: "Initial Setup",
      description:
        "The system dashboard displaying the initial network topology: 5 virtual devices (sender in basement dead zone, 3 intermediate hop phones, and 1 bridge node) alongside seeded transactional account balances.",
      keyTakeaways: [
        "Sender phone initialized in offline dead zone with ₹5,000.00 balance",
        "Intermediate mesh phones initialized with zero cached packets",
        "Bridge node primed for opportunistic 4G cellular connectivity",
        "Idempotency cache initialized to size 0 ready for incoming transactions"
      ]
    },
    {
      id: 2,
      figure: "Figure A.2",
      title: "Packet Encrypted and Injected at the Sender Device",
      category: "Encryption",
      icon: Lock,
      src: `${import.meta.env.BASE_URL}assets/screenshots/screenshot-2.png`,
      altSrc: `${import.meta.env.BASE_URL}assets/screenshots/image copy.png`,
      badge: "Hybrid Crypto",
      description:
        "Sender initiates a ₹500 payment offline. The client-side HybridCryptoService encrypts the payment JSON with AES-256-GCM and encrypts the AES key using Bank's RSA-2048 public key with OAEP padding.",
      keyTakeaways: [
        "Packet PKT-6E10865F generated with UUID nonce and signed timestamp",
        "Hybrid envelope wire size: ~564 bytes Base64 encoded",
        "Untrusted hop nodes have zero access to amounts, PINs, or keys",
        "Packet injected into sender phone queue with initial Time-To-Live TTL=5"
      ]
    },
    {
      id: 3,
      figure: "Figure A.3",
      title: "After One Gossip Round: All Devices Hold the Packet",
      category: "Mesh",
      icon: Radio,
      src: `${import.meta.env.BASE_URL}assets/screenshots/screenshot-3.png`,
      altSrc: `${import.meta.env.BASE_URL}assets/screenshots/image copy 2.png`,
      badge: "P2P BLE Mesh",
      description:
        "Demonstration of peer-to-peer ad-hoc Bluetooth mesh relaying. Following a single hop gossiping round, the encrypted packet has safely propagated across intermediary stranger phones.",
      keyTakeaways: [
        "Packet relayed across phone-stranger1, phone-stranger2, and phone-stranger3",
        "TTL decrements automatically at each hop to eliminate network flooding",
        "Hop nodes forward ciphertext without decrypting or exposing sensitive data",
        "Bridge node receives packet while remaining ready for 4G uplink"
      ]
    },
    {
      id: 4,
      figure: "Figure A.4",
      title: "Bridge Upload and Settlement of the Payment",
      category: "Settlement",
      icon: UploadCloud,
      src: `${import.meta.env.BASE_URL}assets/screenshots/screenshot-4.png`,
      altSrc: `${import.meta.env.BASE_URL}assets/screenshots/image copy 3.png`,
      badge: "ACID Ledger",
      description:
        "The bridge node walks outside into cellular range and flushes the queued packet via HTTPS POST /api/bridge/ingest. The core banking server validates authenticity and executes atomic debit/credit settlement.",
      keyTakeaways: [
        "Opportunistic cellular flush succeeds upon reaching 4G boundary",
        "Bank unwraps AES key via private RSA key and validates 128-bit AEAD tag",
        "Alice debited ₹500 (balance ₹4,500), Bob credited ₹500 (balance ₹1,500)",
        "Transaction marked SETTLED with immutable audit trail committed"
      ]
    },
    {
      id: 5,
      figure: "Figure A.5",
      title: "Duplicate Delivery Dropped & Insufficient-Balance Rejection",
      category: "Security",
      icon: ShieldCheck,
      src: `${import.meta.env.BASE_URL}assets/screenshots/screenshot-5.png`,
      altSrc: `${import.meta.env.BASE_URL}assets/screenshots/image copy 4.png`,
      badge: "Anti-Replay",
      description:
        "Resiliency testing against concurrent duplicate packet arrival and invalid balance attempts. Shows SHA-256 idempotency cache dropping duplicate payloads with zero RSA CPU overhead, and balance guards rejecting overspending.",
      keyTakeaways: [
        "Duplicate deliveries instantly dropped via atomic SHA-256 putIfAbsent cache",
        "Zero redundant database debits or cryptographic overhead",
        "Transactions exceeding account balance safely rejected with clear audit codes",
        "System maintains 100% data integrity under multi-bridge race conditions"
      ]
    }
  ];

  const categories = ["All", "Dashboard", "Encryption", "Mesh", "Settlement", "Security"];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeModalIndex, setActiveModalIndex] = useState(null);

  const filteredScreenshots =
    selectedCategory === "All"
      ? screenshots
      : screenshots.filter((s) => s.category === selectedCategory);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeModalIndex === null) return;
      if (e.key === "Escape") setActiveModalIndex(null);
      if (e.key === "ArrowRight") {
        setActiveModalIndex((prev) => (prev + 1) % screenshots.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveModalIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalIndex, screenshots.length]);

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 text-xs font-mono font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Project Implementation & UI Proofs</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
          System Screenshots & Execution Gallery
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
          Verified visual execution results and dashboard telemetry from the project evaluation report, documenting offline payment creation, BLE mesh hopping, 4G opportunistic ingestion, and atomic ACID clearing.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
              selectedCategory === cat
                ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 font-bold"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-800"
            }`}
          >
            {cat} {cat === "All" ? `(${screenshots.length})` : ""}
          </button>
        ))}
      </div>

      {/* Screenshot Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredScreenshots.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070e1e] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              {/* Image Preview Container */}
              <div
                className="relative bg-slate-950 overflow-hidden cursor-pointer aspect-[16/10] flex items-center justify-center border-b border-slate-200 dark:border-slate-800/80 group-hover:border-emerald-500/30 transition-colors"
                onClick={() => setActiveModalIndex(item.id - 1)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-contain p-2 group-hover:scale-[1.02] transition-transform duration-300"
                  onError={(e) => {
                    // Fallback to original image name if needed
                    if (e.target.src !== item.altSrc) {
                      e.target.src = item.altSrc;
                    }
                  }}
                />

                {/* Hover Overlay with Inspect Icon */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <span className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-lg">
                    <Maximize2 className="w-4 h-4" />
                    <span>Expand Screenshot</span>
                  </span>
                </div>

                {/* Figure Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/90 text-emerald-400 font-mono text-xs font-bold border border-slate-700 shadow-md">
                  {item.figure}
                </div>

                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[11px] font-semibold border border-emerald-500/40">
                  {item.badge}
                </div>
              </div>

              {/* Card Content & Analysis */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400 dark:text-slate-500 mb-1">
                    <Icon className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{item.category} Category</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bullet Points */}
                <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800/80 font-mono text-[11px]">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                    Key Highlights:
                  </span>
                  {item.keyTakeaways.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                      <span className="text-emerald-500 shrink-0 font-bold">✓</span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                {/* Inspect Action */}
                <div className="pt-2">
                  <button
                    onClick={() => setActiveModalIndex(item.id - 1)}
                    className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-emerald-500 hover:text-slate-950 dark:hover:bg-emerald-500 dark:hover:text-slate-950 text-slate-700 dark:text-slate-300 font-mono text-xs font-semibold border border-slate-200 dark:border-slate-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View High-Resolution Capture</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {activeModalIndex !== null && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="relative max-w-5xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
            {/* Modal Topbar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-bold text-xs border border-emerald-500/40">
                  {screenshots[activeModalIndex].figure}
                </span>
                <h3 className="font-display font-bold text-white text-sm sm:text-base truncate max-w-md">
                  {screenshots[activeModalIndex].title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={screenshots[activeModalIndex].src}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition-colors"
                  title="Open full size in new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setActiveModalIndex(null)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Close (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Image Display with Navigation Buttons */}
            <div className="relative flex-1 bg-black flex items-center justify-center p-4 overflow-auto min-h-[300px]">
              <img
                src={screenshots[activeModalIndex].src}
                alt={screenshots[activeModalIndex].title}
                className="max-h-[65vh] w-auto max-w-full object-contain rounded-lg"
              />

              {/* Prev Button */}
              <button
                onClick={() =>
                  setActiveModalIndex(
                    (activeModalIndex - 1 + screenshots.length) % screenshots.length
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 hover:bg-emerald-500 hover:text-slate-950 text-white border border-slate-700 shadow-xl transition-colors cursor-pointer"
                title="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Next Button */}
              <button
                onClick={() => setActiveModalIndex((activeModalIndex + 1) % screenshots.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 hover:bg-emerald-500 hover:text-slate-950 text-white border border-slate-700 shadow-xl transition-colors cursor-pointer"
                title="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Bottom Caption */}
            <div className="p-5 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <p className="text-slate-300 font-sans leading-relaxed">
                {screenshots[activeModalIndex].description}
              </p>
              <div className="font-mono text-slate-500 shrink-0">
                {activeModalIndex + 1} of {screenshots.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
