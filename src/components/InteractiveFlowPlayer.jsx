import React, { useState, useEffect, useRef } from "react";
import { sounds } from "../utils/sound";
import confetti from "canvas-confetti";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  Lock,
  Radio,
  UploadCloud,
  ShieldCheck,
  CheckCircle2,
  IndianRupee,
  WifiOff,
  Signal,
  Server,
  Smartphone,
  Zap,
  ArrowRight
} from "lucide-react";

export default function InteractiveFlowPlayer() {
  const TOTAL_DURATION = 35; // 35 seconds total continuous video simulation

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // in seconds
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef(null);
  const timerRef = useRef(null);
  const lastSpokenChapterRef = useRef(-1);

  // Chapters of the continuous narrative starring the 5 team members:
  // 1. Sairam H (651) - Sender in basement
  // 2. Mahanth H (501) - BLE Mesh Relay 1
  // 3. Veeresh H (502) - BLE Mesh Relay 2
  // 4. Bhavana K (503) - 4G Bridge Gateway
  // 5. Prateek S (506) - Receiver / Merchant (Settled)
  const chapters = [
    {
      id: 0,
      startTime: 0,
      endTime: 7,
      tag: "Part 1: Offline Creation",
      title: "Sairam Creates Payment in Basement (0 Bars Signal)",
      summary: "Sairam is in an underground canteen with zero network. He sends ₹500 to Prateek offline.",
      narration:
        "Sairam is in the college basement canteen with zero internet connectivity and needs to pay Prateek five hundred rupees. Sairam's phone generates an authenticated payment instruction completely offline.",
      activeNodes: ["sairam"],
      statusBadge: "0 Bars · Zero Internet Needed",
      activePhase: "creation",
      balances: { sairam: 5000, prateek: 1000 }
    },
    {
      id: 1,
      startTime: 7,
      endTime: 14,
      tag: "Part 2: Local Encryption",
      title: "Hybrid Encryption: AES-256-GCM + Bank's RSA-2048 OAEP",
      summary: "Sairam's phone seals the payment inside an authenticated 564-byte cryptographic envelope.",
      narration:
        "Sairam's phone encrypts the transaction payload using an ephemeral AES-256 key in GCM mode, and wraps the key using the bank's RSA-2048 public key. Intermediate devices relaying the packet have zero access to the amount or PIN.",
      activeNodes: ["sairam"],
      statusBadge: "RSA-OAEP + AES-256-GCM Sealed",
      activePhase: "encryption",
      balances: { sairam: 5000, prateek: 1000 }
    },
    {
      id: 2,
      startTime: 14,
      endTime: 21,
      tag: "Part 3: Peer BLE Hopping",
      title: "Bluetooth Mesh Hopping: Sairam → Mahanth → Veeresh",
      summary: "Encrypted packet hops peer-to-peer across phones in the corridor and stairwell (TTL 5 → 3).",
      narration:
        "The encrypted packet broadcasts over Bluetooth Low Energy. It hops from Sairam to Mahanth in the corridor, and then to Veeresh near the stairs, safely traveling without internet or cellular connectivity.",
      activeNodes: ["sairam", "mahanth", "veeresh"],
      statusBadge: "P2P BLE Mesh Hopping (TTL: 3)",
      activePhase: "mesh",
      balances: { sairam: 5000, prateek: 1000 }
    },
    {
      id: 3,
      startTime: 21,
      endTime: 28,
      tag: "Part 4: 4G Gateway Uplink",
      title: "Bhavana Steps Outside Into 4G Range (Bridge Uplink)",
      summary: "Bhavana's phone opportunistically connects to 4G and flushes the queued envelope to the bank.",
      narration:
        "The packet reaches Bhavana as she steps outside into 4G cellular coverage. Her phone acts as an opportunistic bridge, instantly flushing the queued packet over HTTPS to the core banking server.",
      activeNodes: ["veeresh", "bhavana", "bank"],
      statusBadge: "4G Bridge Gateway Flush",
      activePhase: "bridge",
      balances: { sairam: 5000, prateek: 1000 }
    },
    {
      id: 4,
      startTime: 28,
      endTime: 35,
      tag: "Part 5: Settlement Committed",
      title: "Core Bank ACID Ledger Commit: Prateek Credited ₹500",
      summary: "Bank validates SHA-256 idempotency, unwraps keys, debits Sairam, and settles Prateek.",
      narration:
        "The core banking server verifies the cryptographic signature, checks SHA-256 idempotency to prevent double spending, and commits the transaction. Sairam is debited, and Prateek receives the five hundred rupees successfully!",
      activeNodes: ["bank", "prateek"],
      statusBadge: "Settlement Confirmed (TXN-7B29F4)",
      activePhase: "settled",
      balances: { sairam: 4500, prateek: 1500 }
    }
  ];

  // Helper to determine active chapter
  const currentChapterIndex = Math.min(
    chapters.length - 1,
    chapters.findIndex((c) => currentTime >= c.startTime && currentTime < c.endTime) !== -1
      ? chapters.findIndex((c) => currentTime >= c.startTime && currentTime < c.endTime)
      : chapters.length - 1
  );
  const currentChapter = chapters[currentChapterIndex];

  // Speech narration helper
  const speakNarration = (text) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = Math.min(1.4, speed * 1.05);
      utterance.pitch = 1.0;
      utterance.lang = "en-US";
      window.speechSynthesis.speak(utterance);
    } catch (e) {}
  };

  // Continuous playback tick
  useEffect(() => {
    if (!isPlaying) {
      clearInterval(timerRef.current);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    // Trigger narration on chapter change
    if (lastSpokenChapterRef.current !== currentChapterIndex) {
      lastSpokenChapterRef.current = currentChapterIndex;
      speakNarration(currentChapter.narration);

      if (currentChapterIndex === 4) {
        sounds.playPaySuccess();
        try {
          confetti({ particleCount: 70, spread: 70, origin: { y: 0.75 } });
        } catch (e) {}
      } else if (currentChapterIndex > 0) {
        sounds.playHop();
      }
    }

    const intervalMs = 100;
    const deltaSeconds = (intervalMs / 1000) * speed;

    timerRef.current = setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + deltaSeconds;
        if (next >= TOTAL_DURATION) {
          setIsPlaying(false);
          return TOTAL_DURATION;
        }
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timerRef.current);
  }, [isPlaying, currentChapterIndex, speed, voiceEnabled]);

  const togglePlay = () => {
    sounds.playClick();
    if (currentTime >= TOTAL_DURATION) {
      setCurrentTime(0);
      lastSpokenChapterRef.current = -1;
    }
    setIsPlaying(!isPlaying);
  };

  const handleRestart = () => {
    sounds.playClick();
    setCurrentTime(0);
    lastSpokenChapterRef.current = -1;
    setIsPlaying(true);
  };

  const handleSeek = (seconds) => {
    sounds.playClick();
    const clamped = Math.max(0, Math.min(TOTAL_DURATION, seconds));
    setCurrentTime(clamped);
    lastSpokenChapterRef.current = -1;
    if (isPlaying) {
      const idx = Math.min(
        chapters.length - 1,
        chapters.findIndex((c) => clamped >= c.startTime && clamped < c.endTime)
      );
      if (idx !== -1) {
        speakNarration(chapters[idx].narration);
      }
    }
  };

  const toggleVoice = () => {
    sounds.playClick();
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (!next && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    } else if (next && isPlaying) {
      speakNarration(currentChapter.narration);
    }
  };

  const cycleSpeed = () => {
    sounds.playClick();
    setSpeed((prev) => (prev === 1 ? 1.25 : prev === 1.25 ? 1.5 : 1));
  };

  const toggleFullscreen = () => {
    sounds.playClick();
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const formatTime = (secs) => {
    const s = Math.floor(secs);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m.toString().padStart(2, "0")}:${rem.toString().padStart(2, "0")}`;
  };

  const progressPct = (currentTime / TOTAL_DURATION) * 100;

  // Real team member participants
  const teamNodes = [
    {
      id: "sairam",
      name: "Sairam H",
      role: "Sender (Basement)",
      location: "Campus Basement Canteen",
      icon: Smartphone,
      signal: "0 Bars · Offline",
      signalType: "none",
      color: "emerald"
    },
    {
      id: "mahanth",
      name: "Mahanth H",
      role: "Mesh Hop #1",
      location: "Ground Floor Corridor",
      icon: Radio,
      signal: "BLE Mesh Relay",
      signalType: "ble",
      color: "cyan"
    },
    {
      id: "veeresh",
      name: "Veeresh H",
      role: "Mesh Hop #2",
      location: "Stairwell Exit",
      icon: Radio,
      signal: "BLE Mesh Relay",
      signalType: "ble",
      color: "blue"
    },
    {
      id: "bhavana",
      name: "Bhavana K",
      role: "4G Bridge Gateway",
      location: "Campus Main Gate",
      icon: UploadCloud,
      signal: "4G / LTE Uplink",
      signalType: "4g",
      color: "purple"
    },
    {
      id: "bank",
      name: "Bank Core Server",
      role: "Core Banking Ledger",
      location: "Cloud Datacenter",
      icon: Server,
      isServer: true,
      signal: "ACID Database (H2)",
      signalType: "cloud",
      color: "amber"
    },
    {
      id: "prateek",
      name: "Prateek S",
      role: "Receiver / Merchant",
      location: "Canteen Payment Counter",
      icon: CheckCircle2,
      signal: "Settlement Confirmed",
      signalType: "success",
      color: "emerald"
    }
  ];

  return (
    <div
      ref={containerRef}
      className={`rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#070e1e] p-5 sm:p-7 shadow-2xl transition-colors duration-200 ${
        isFullscreen ? "p-8 flex flex-col justify-center bg-slate-950 text-white" : ""
      }`}
    >
      {/* Simulation Video Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
              Live Offline Payment Simulation Video
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-world demonstration: Sairam transfers ₹500 to Prateek across peer mesh nodes with zero internet.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25 font-bold flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            {currentChapter.statusBadge}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[11px]">
            {speed}x
          </span>
        </div>
      </div>

      {/* Main Simulation Screen (Cinematic Video Stage) */}
      <div className="my-5 rounded-2xl border border-slate-800 bg-slate-950 p-5 sm:p-6 relative overflow-hidden shadow-2xl text-white">
        {/* Glow Accents */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Top Video Status & Balances */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 font-mono text-xs z-10 relative border-b border-slate-800/80 pb-3">
          {/* Sairam Balance */}
          <div className="flex items-center gap-2.5 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center font-bold text-xs">
              ₹
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Sairam H (Sender)</div>
              <div className="font-bold text-white text-xs">
                ₹{currentChapter.balances.sairam.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Central Live Packet Status */}
          <div className="flex items-center gap-2 bg-slate-900/90 px-4 py-1.5 rounded-xl border border-emerald-500/30">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[11px] text-slate-300">In-Transit:</span>
            <span className="font-bold text-emerald-400 text-xs flex items-center gap-0.5">
              <IndianRupee className="w-3.5 h-3.5" /> 500.00
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-[10px] text-cyan-300 font-semibold">{currentChapter.tag}</span>
          </div>

          {/* Prateek Balance */}
          <div className="flex items-center gap-2.5 bg-slate-900/90 px-3 py-1.5 rounded-xl border border-slate-800">
            <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center font-bold text-xs">
              ₹
            </div>
            <div>
              <div className="text-[10px] text-slate-400">Prateek S (Receiver)</div>
              <div className="font-bold text-emerald-400 text-xs">
                ₹{currentChapter.balances.prateek.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Topology Canvas: The Single Connected Payment Journey */}
        <div className="relative z-10 py-4 my-2">
          {/* Continuous Flow Beam Behind Cards */}
          <div className="hidden md:block absolute top-1/2 left-8 right-8 -translate-y-6 h-1 bg-slate-800 z-0">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-amber-400 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Grid of 6 Unified Actors */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 z-10 relative">
            {teamNodes.map((node) => {
              const isActive = currentChapter.activeNodes.includes(node.id);
              const NodeIcon = node.icon;

              return (
                <div
                  key={node.id}
                  className={`p-3.5 rounded-2xl border transition-all duration-300 flex flex-col items-center text-center relative ${
                    isActive
                      ? "bg-slate-900 border-emerald-500 shadow-xl shadow-emerald-500/20 scale-105"
                      : "bg-slate-950/80 border-slate-800/80 opacity-65 hover:opacity-85"
                  }`}
                >
                  {/* Active Indicator Pin */}
                  {isActive && (
                    <div className="absolute -top-2 px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[9px] font-mono font-bold flex items-center gap-1 shadow-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-950 animate-ping" />
                      ACTIVE
                    </div>
                  )}

                  {/* Clean Device / Node Icon (No Photo) */}
                  <div className="relative my-2">
                    <div
                      className={`w-12 h-12 rounded-xl transition-all flex items-center justify-center ${
                        isActive
                          ? "bg-emerald-500/20 border border-emerald-400 text-emerald-300 ring-4 ring-emerald-500/20 shadow-lg shadow-emerald-500/25"
                          : "bg-slate-800/80 border border-slate-700/80 text-slate-400"
                      }`}
                    >
                      <NodeIcon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Name ONLY (No Roll Number, No Photo) */}
                  <div className="mt-1 w-full">
                    <div className="font-bold text-white text-xs truncate">{node.name}</div>
                  </div>

                  {/* Role & Location */}
                  <div className="mt-1 text-[10px] text-emerald-400 font-medium leading-tight">
                    {node.role}
                  </div>

                  {/* Signal Tag */}
                  <div className="mt-2.5 text-[9px] font-mono px-2 py-0.5 rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/60 flex items-center gap-1">
                    {node.signalType === "none" && <WifiOff className="w-2.5 h-2.5 text-rose-400" />}
                    {node.signalType === "ble" && <Radio className="w-2.5 h-2.5 text-cyan-400" />}
                    {node.signalType === "4g" && <Signal className="w-2.5 h-2.5 text-purple-400" />}
                    {node.signalType === "cloud" && <Server className="w-2.5 h-2.5 text-amber-400" />}
                    {node.signalType === "success" && <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />}
                    <span className="truncate">{node.signal}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Closed Captions & Live Narration Subtitle Bar */}
        <div className="mt-4 p-4 rounded-xl bg-slate-900/90 border border-slate-800 font-mono text-xs text-slate-200 flex items-start gap-3 shadow-inner">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold text-[11px] border border-emerald-500/30">
            CC
          </div>
          <div className="space-y-1">
            <div className="font-bold text-white text-xs font-display flex items-center gap-2">
              <span>{currentChapter.title}</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
              {currentChapter.summary}
            </p>
          </div>
        </div>
      </div>

      {/* Modern Continuous Video Scrubber & Timeline */}
      <div className="space-y-2 mb-4">
        {/* Timeline Bar */}
        <div
          className="relative w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full cursor-pointer overflow-hidden group select-none"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const pct = clickX / rect.width;
            handleSeek(pct * TOTAL_DURATION);
          }}
        >
          {/* Progress fill */}
          <div
            className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-amber-400 transition-all duration-100 relative"
            style={{ width: `${progressPct}%` }}
          />

          {/* Chapter Milestone Ticks along the continuous bar */}
          {chapters.map((ch) => {
            const tickPct = (ch.startTime / TOTAL_DURATION) * 100;
            return (
              <div
                key={ch.id}
                className="absolute top-0 bottom-0 w-0.5 bg-slate-950/40"
                style={{ left: `${tickPct}%` }}
                title={`${ch.tag}: ${ch.title}`}
              />
            );
          })}
        </div>

        {/* Milestone Labels below timeline (Interactive jumps) */}
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 px-0.5">
          <div className="flex items-center gap-4">
            <span className="font-bold text-slate-800 dark:text-slate-200">
              {formatTime(currentTime)} / {formatTime(TOTAL_DURATION)}
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium truncate max-w-[200px] sm:max-w-md">
              {currentChapter.tag}: {currentChapter.title}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[10px]">
            {chapters.map((ch) => (
              <button
                key={ch.id}
                onClick={() => handleSeek(ch.startTime)}
                className={`hover:underline cursor-pointer transition-colors ${
                  currentChapterIndex === ch.id
                    ? "text-emerald-600 dark:text-emerald-400 font-bold"
                    : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                }`}
              >
                {ch.tag.split(":")[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Video Player Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          {/* Master Play / Pause Button */}
          <button
            onClick={togglePlay}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 transition-all cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Pause Video</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>{currentTime >= TOTAL_DURATION ? "Replay Video" : "Play Simulation Video"}</span>
              </>
            )}
          </button>

          {/* Voice Narration Toggle */}
          <button
            onClick={toggleVoice}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
              voiceEnabled
                ? "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30 hover:bg-cyan-500/25"
                : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{voiceEnabled ? "Voice Narration ON" : "Voice Muted"}</span>
          </button>

          {/* Restart Button */}
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 text-xs font-mono transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restart</span>
          </button>
        </div>

        {/* Speed & Fullscreen Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={cycleSpeed}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 text-xs font-mono transition-all cursor-pointer"
          >
            Speed: {speed}x
          </button>

          <button
            onClick={toggleFullscreen}
            title="Toggle Fullscreen"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
