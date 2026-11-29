import React, { useState, useEffect, useRef } from "react";
import { sounds } from "../utils/sound";
import confetti from "canvas-confetti";
import { CurrencyBadge } from "./CurrencyCard";
import {
  Radio,
  Wifi,
  WifiOff,
  Send,
  RotateCw,
  UploadCloud,
  Play,
  Pause,
  AlertTriangle,
  CheckCircle,
  Sliders,
  Shield,
  Layers,
  IndianRupee,
  Activity,
  History
} from "lucide-react";

export default function MeshNetworkSimulator() {
  // Device nodes configuration matching MeshSimulatorService.java & MeshSimulationService.java
  const [nodes, setNodes] = useState([
    { id: "phone-sairam", name: "Sairam's Phone", type: "Sender (561)", hasInternet: false, x: 70, y: 140, group: "A", packets: [] },
    { id: "phone-mahanth", name: "Mahanth's Phone", type: "Hop 1 (501)", hasInternet: false, x: 200, y: 70, group: "A", packets: [] },
    { id: "phone-veeresh", name: "Veeresh's Phone", type: "Hop 2 (502)", hasInternet: false, x: 220, y: 210, group: "A", packets: [] },
    { id: "phone-bhavana", name: "Bhavana's Phone", type: "4G Bridge (503)", hasInternet: true, x: 380, y: 140, group: "A", packets: [] },
    { id: "phone-prateek", name: "Prateek's Phone", type: "Receiver (506)", hasInternet: true, x: 530, y: 140, group: "A", packets: [] }
  ]);

  // Account balances
  const [balances, setBalances] = useState({
    "sairam@demo": 5000.00,
    "prateek@demo": 1000.00,
    "mahanth@demo": 2500.00,
    "veeresh@demo": 2000.00,
    "bhavana@demo": 3000.00
  });

  // Settings
  const [range, setRange] = useState(175);
  const [packetLoss, setPacketLoss] = useState(10);
  const [partitionEnabled, setPartitionEnabled] = useState(false);
  const [sendAmount, setSendAmount] = useState(500);
  const [receiver, setReceiver] = useState("prateek@demo");

  // Metrics
  const [metrics, setMetrics] = useState({
    injected: 0,
    gossipedHops: 0,
    settled: 0,
    duplicatesBlocked: 0,
    dropped: 0
  });

  // Event log
  const [events, setEvents] = useState([
    { time: "00:00:00", type: "SYSTEM", message: "Mesh Network Simulator initialized. 5 virtual devices online." }
  ]);

  const [activePackets, setActivePackets] = useState([]);
  const [autoRunning, setAutoRunning] = useState(false);
  const autoTimerRef = useRef(null);

  const addEvent = (type, message) => {
    const time = new Date().toTimeString().split(" ")[0];
    setEvents(prev => [{ time, type, message }, ...prev.slice(0, 49)]);
  };

  // Calculate distance between two nodes
  const distance = (n1, n2) => Math.hypot(n1.x - n2.x, n1.y - n2.y);

  // Check if two nodes can communicate
  const isConnected = (n1, n2) => {
    if (partitionEnabled && n1.group !== n2.group) return false;
    return distance(n1, n2) <= range;
  };

  // Toggle network partition
  const handleTogglePartition = () => {
    sounds.playAlert();
    const next = !partitionEnabled;
    setPartitionEnabled(next);
    setNodes(prev =>
      prev.map(n => {
        if (n.id === "phone-bhavana" || n.id === "phone-prateek") {
          return { ...n, group: next ? "B" : "A" };
        }
        return n;
      })
    );
    addEvent(
      "NETWORK",
      next
        ? "Network partition CREATED: Sairam, Mahanth & Veeresh (Group A) isolated from Bhavana & Prateek (Group B)."
        : "Network partition HEALED: All nodes reconnected into single mesh."
    );
  };

  // Inject a payment into Sairam's phone
  const handleInjectPayment = () => {
    if (balances["sairam@demo"] < sendAmount) {
      sounds.playAlert();
      addEvent("REJECTED", `Insufficient balance: Sairam has ₹${balances["sairam@demo"].toFixed(2)}, cannot send ₹${sendAmount}`);
      return;
    }

    sounds.playClick();
    const pktId = "PKT-" + Math.random().toString(16).slice(2, 8).toUpperCase();
    const newPacket = {
      id: pktId,
      sender: "sairam@demo",
      receiver: receiver,
      amount: parseFloat(sendAmount),
      ttl: 5,
      hopCount: 0,
      createdAt: new Date().toLocaleTimeString(),
      status: "IN_TRANSIT"
    };

    setNodes(prev =>
      prev.map(n => (n.id === "phone-sairam" ? { ...n, packets: [newPacket, ...n.packets] } : n))
    );

    setActivePackets(prev => [newPacket, ...prev]);
    setMetrics(prev => ({ ...prev, injected: prev.injected + 1 }));
    addEvent(
      "INJECT",
      `${pktId} (₹${sendAmount} Sairam → ${receiver}) encrypted with RSA-OAEP + AES-GCM and injected at phone-sairam (TTL=5).`
    );
  };

  // Run One Gossip Round
  const handleGossipRound = () => {
    sounds.playHop();
    let forwardCount = 0;

    setNodes(prevNodes => {
      const nextNodes = prevNodes.map(n => ({ ...n, packets: [...n.packets] }));

      // Pick connected pairs and propagate
      for (let i = 0; i < nextNodes.length; i++) {
        for (let j = 0; j < nextNodes.length; j++) {
          if (i === j) continue;
          const u = nextNodes[i];
          const v = nextNodes[j];

          if (isConnected(u, v)) {
            u.packets.forEach(pkt => {
              // Check if v already has it
              const alreadyHas = v.packets.some(p => p.id === pkt.id);
              if (!alreadyHas && pkt.ttl > 1) {
                // Check packet loss simulation
                const roll = Math.random() * 100;
                if (roll >= packetLoss) {
                  v.packets.push({
                    ...pkt,
                    ttl: pkt.ttl - 1,
                    hopCount: pkt.hopCount + 1
                  });
                  forwardCount++;
                }
              }
            });
          }
        }
      }

      return nextNodes;
    });

    setMetrics(prev => ({ ...prev, gossipedHops: prev.gossipedHops + forwardCount }));
    addEvent("GOSSIP", `Gossip round executed: ${forwardCount} packet copies forwarded across reachable Bluetooth hops.`);
  };

  // Bridge uploads held packets to backend
  const handleBridgeFlush = () => {
    const bridgeNode = nodes.find(n => n.id === "phone-bridge");
    if (!bridgeNode || bridgeNode.packets.length === 0) {
      sounds.playAlert();
      addEvent("BRIDGE", "Bridge node holds 0 packets to upload. Run gossip rounds to propagate packets to the bridge.");
      return;
    }

    sounds.playPaySuccess();
    try {
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 } });
    } catch (e) { }

    const packetsToSettle = [...bridgeNode.packets];
    let settledDelta = 0;
    const newBalances = { ...balances };

    packetsToSettle.forEach(pkt => {
      if (newBalances[pkt.sender] >= pkt.amount) {
        newBalances[pkt.sender] -= pkt.amount;
        newBalances[pkt.receiver] += pkt.amount;
        settledDelta++;
        addEvent(
          "SETTLEMENT",
          `✅ ${pkt.id} SETTLED via /api/bridge/ingest: ₹${pkt.amount} debited from ${pkt.sender}, credited to ${pkt.receiver}. (Hash claimed in idempotency cache)`
        );
      } else {
        addEvent("REJECTED", `❌ ${pkt.id} REJECTED at backend: Insufficient funds at settlement time.`);
      }
    });

    setBalances(newBalances);
    setMetrics(prev => ({
      ...prev,
      settled: prev.settled + settledDelta
    }));

    // Clear packets from mesh after settlement
    setNodes(prev => prev.map(n => ({ ...n, packets: [] })));
    setActivePackets([]);
  };

  // Auto runner
  useEffect(() => {
    if (autoRunning) {
      autoTimerRef.current = setInterval(() => {
        handleGossipRound();
      }, 1200);
    } else {
      clearInterval(autoTimerRef.current);
    }
    return () => clearInterval(autoTimerRef.current);
  }, [autoRunning, range, packetLoss, partitionEnabled]);

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/95 p-6 shadow-2xl glass-card text-slate-900 dark:text-white">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-emerald-500" />
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              UPI Mesh Network Lab & Live Topology
            </h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-bold">
              Interactive Simulation
            </span>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Simulates BLE GATT / Wi-Fi Direct ad-hoc gossiping across 5 virtual devices with zero cellular infrastructure in sender zone.
          </p>
        </div>

        {/* Live Metrics Counters */}
        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-500 block">Injected</span>
            <span className="text-white font-bold">{metrics.injected}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-500 block">Hops</span>
            <span className="text-cyan-400 font-bold">{metrics.gossipedHops}</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-500 block">Settled</span>
            <span className="text-emerald-400 font-bold">{metrics.settled}</span>
          </div>
        </div>
      </div>

      {/* Grid: Canvas Topology + Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 border-b border-slate-800/80">

        {/* Topology Canvas Area (7 Cols) */}
        <div className="lg:col-span-8 flex flex-col justify-between rounded-xl bg-slate-950 border border-slate-800/80 p-4 relative overflow-hidden">

          <div className="flex items-center justify-between z-10 mb-2">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live Mesh Graph</span>
              {partitionEnabled && (
                <span className="text-amber-400 font-bold flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Partition Active
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-[11px] font-mono">
              <span className="flex items-center gap-1 text-slate-400">
                <span className="w-2 h-2 rounded-full bg-slate-600" /> Offline Phone
              </span>
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400" /> 4G Bridge
              </span>
            </div>
          </div>

          {/* SVG Topology Visualization */}
          <div className="relative w-full h-[280px] sm:h-[320px]">
            <svg className="w-full h-full" viewBox="0 0 620 280">
              <defs>
                <linearGradient id="linkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.8" />
                </linearGradient>
                <radialGradient id="rangeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#10B981" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Draw communication range circles for active nodes */}
              {nodes.map(node => (
                <circle
                  key={`range-${node.id}`}
                  cx={node.x}
                  cy={node.y}
                  r={range / 2}
                  fill="url(#rangeGlow)"
                  stroke="#10B981"
                  strokeWidth="0.8"
                  strokeDasharray="3 3"
                  opacity="0.35"
                />
              ))}

              {/* Draw connected links */}
              {nodes.map((n1, i) =>
                nodes.slice(i + 1).map(n2 => {
                  const connected = isConnected(n1, n2);
                  if (!connected) return null;
                  return (
                    <line
                      key={`${n1.id}-${n2.id}`}
                      x1={n1.x}
                      y1={n1.y}
                      x2={n2.x}
                      y2={n2.y}
                      stroke="url(#linkGradient)"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      className="animate-pulse"
                    />
                  );
                })
              )}

              {/* Draw Nodes */}
              {nodes.map(node => {
                const hasPackets = node.packets.length > 0;
                return (
                  <g key={node.id} className="cursor-pointer transition-transform duration-150 hover:scale-110">
                    {/* Node base circle */}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.hasInternet ? 22 : 18}
                      fill={node.hasInternet ? "#064E3B" : node.group === "B" && partitionEnabled ? "#451A03" : "#0F172A"}
                      stroke={node.hasInternet ? "#10B981" : hasPackets ? "#F59E0B" : "#334155"}
                      strokeWidth={node.hasInternet ? 3 : 2}
                    />

                    {/* Internet Indicator */}
                    {node.hasInternet ? (
                      <text x={node.x} y={node.y + 4} textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="bold">
                        4G
                      </text>
                    ) : (
                      <text x={node.x} y={node.y + 4} textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="bold">
                        📱
                      </text>
                    )}

                    {/* Packet Badge on Node */}
                    {hasPackets && (
                      <g transform={`translate(${node.x + 10}, ${node.y - 18})`}>
                        <circle cx="6" cy="6" r="9" fill="#F59E0B" />
                        <text x="6" y="9" textAnchor="middle" fill="#000" fontSize="9" fontWeight="bold">
                          ₹{node.packets.length}
                        </text>
                      </g>
                    )}

                    {/* Node Label */}
                    <text
                      x={node.x}
                      y={node.y + 34}
                      textAnchor="middle"
                      fill="#E2E8F0"
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      {node.name}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + 46}
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {node.hasInternet ? "Gateway (Online)" : `Group ${node.group}`}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Action Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-900 mt-2 z-10">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleGossipRound}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/40 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Run 1 Gossip Hop</span>
              </button>

              <button
                onClick={() => setAutoRunning(!autoRunning)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all ${autoRunning
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:text-white"
                  }`}
              >
                {autoRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{autoRunning ? "Pause Auto Hop" : "Auto Hop Loop"}</span>
              </button>

              <button
                onClick={handleBridgeFlush}
                className="px-3.5 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <UploadCloud className="w-3.5 h-3.5" />
                <span>Bridge Flush to Backend</span>
              </button>
            </div>

            <button
              onClick={handleTogglePartition}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all ${partitionEnabled
                ? "bg-rose-500/20 text-rose-300 border-rose-500/40"
                : "bg-slate-800/80 text-slate-400 border-slate-700 hover:text-slate-200"
                }`}
            >
              {partitionEnabled ? "Heal Partition" : "Simulate Partition"}
            </button>
          </div>
        </div>

        {/* Controls & Injection Panel (5 Cols) */}
        <div className="lg:col-span-4 space-y-4">

          {/* Payment Injection Card */}
          <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/70 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5 text-emerald-400" />
                <span>Inject Payment Instruction</span>
              </h4>
              <span className="text-[10px] font-mono text-emerald-400">Offline Basement</span>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <span className="text-[10px] text-slate-500 font-mono block">From (Sender):</span>
                <div className="font-mono text-slate-200 font-semibold">sairam@demo (Bal: ₹{balances["sairam@demo"].toFixed(2)})</div>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 font-mono block">To (Receiver):</span>
                <select
                  value={receiver}
                  onChange={e => setReceiver(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 font-mono text-slate-200 text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option value="prateek@demo">prateek@demo (Merchant / Prateek S)</option>
                  <option value="mahanth@demo">mahanth@demo (Peer / Mahanth H)</option>
                  <option value="veeresh@demo">veeresh@demo (Peer / Veeresh H)</option>
                  <option value="bhavana@demo">bhavana@demo (Bridge / Bhavana K)</option>
                </select>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 font-mono block">Transfer Amount (₹):</span>
                <div className="relative">
                  <span className="absolute left-2.5 top-1.5 text-xs text-slate-500 font-bold">₹</span>
                  <input
                    type="number"
                    value={sendAmount}
                    onChange={e => setSendAmount(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-800 rounded pl-6 pr-2 py-1 font-mono text-emerald-400 text-xs font-bold focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <button
                onClick={handleInjectPayment}
                className="w-full mt-2 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/20 cursor-pointer transition-all"
              >
                <IndianRupee className="w-3.5 h-3.5" />
                <span>Encrypt & Drop in Mesh</span>
              </button>
            </div>
          </div>

          {/* Network Parameters Card */}
          <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/70 space-y-3 font-mono text-xs">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>Network Tuning</span>
            </h4>

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-400">BLE Range</span>
                <span className="text-cyan-400 font-bold">{range} px</span>
              </div>
              <input
                type="range"
                min="60"
                max="300"
                value={range}
                onChange={e => setRange(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-400">Packet Loss</span>
                <span className="text-amber-400 font-bold">{packetLoss}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="80"
                value={packetLoss}
                onChange={e => setPacketLoss(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Account Ledger & Live Event Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">

        {/* Real-time Balances Table (5 Cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
              <span>Core Banking Ledger</span>
            </h4>
            <span className="text-[10px] font-mono text-slate-500">H2 / ACID Database</span>
          </div>

          <div className="overflow-x-auto border border-slate-800 rounded-xl bg-slate-950">
            <table className="w-full text-xs font-mono">
              <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-2 px-3 text-left">VPA</th>
                  <th className="py-2 px-3 text-right">Balance</th>
                  <th className="py-2 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {Object.entries(balances).map(([vpa, bal]) => (
                  <tr key={vpa} className="hover:bg-slate-900/40">
                    <td className="py-2.5 px-3 font-semibold text-slate-200">{vpa}</td>
                    <td className="py-2.5 px-3 text-right font-bold text-emerald-400 font-finance">
                      <CurrencyBadge amount={bal} />
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        ACTIVE
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Event Stream (7 Cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              <span>Network & Settlement Event Log</span>
            </h4>
            <span className="text-[10px] font-mono text-slate-500">Live SSE Feed</span>
          </div>

          <div className="h-44 overflow-y-auto rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs space-y-1.5">
            {events.map((evt, idx) => (
              <div key={idx} className="flex items-start gap-2 text-[11px] leading-tight">
                <span className="text-slate-500 shrink-0">[{evt.time}]</span>
                <span
                  className={`px-1 rounded text-[9px] font-bold shrink-0 ${evt.type === "SETTLEMENT"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : evt.type === "INJECT"
                      ? "bg-blue-500/20 text-blue-400"
                      : evt.type === "GOSSIP"
                        ? "bg-purple-500/20 text-purple-400"
                        : evt.type === "NETWORK"
                          ? "bg-amber-500/20 text-amber-400"
                          : evt.type === "REJECTED"
                            ? "bg-rose-500/20 text-rose-400"
                            : "bg-slate-800 text-slate-400"
                    }`}
                >
                  {evt.type}
                </span>
                <span className="text-slate-300 break-words">{evt.message}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
