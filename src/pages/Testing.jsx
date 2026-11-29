import React from "react";
import { testSuiteResults } from "../data/projectData";
import {
  CheckCircle2,
  Zap,
  Terminal,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Cpu,
  FileCode,
  Layers
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Testing() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      
      {/* Title */}
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-medium">
          <span>Verification & Quality Assurance</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white">
          Concurrency Stress Testing & Security Audits
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Financial systems must guarantee transaction idempotency even under high concurrency and race conditions. Our test suite rigorously verifies multi-threaded bridge ingestion, daily transaction limits, and optimistic locking.
        </p>
      </div>

      {/* Featured Concurrency Test: 3 Bridges Simultaneous Delivery */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-gradient-to-br dark:from-slate-950 dark:via-[#071324] dark:to-slate-950 p-6 sm:p-8 space-y-6 glass-card shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                The Killer Concurrency Test: 3 Bridges Delivering at the Exact Same Instant
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Simulates a worst-case race condition where 3 separate phones outside upload the identical payment instruction simultaneously.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-bold self-start sm:self-auto">
            100% PASSED (0 Duplicates)
          </span>
        </div>

        {/* Narrative & Code Excerpt */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start font-mono text-xs">
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
              <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 block tracking-wider">
                Test Scenario Details (IdempotencyConcurrencyTest.java):
              </span>
              <ul className="space-y-2 text-slate-700 dark:text-slate-300 text-[11px] list-disc list-inside leading-relaxed">
                <li>Alice creates 1 encrypted payment instruction for Bob (₹100.00).</li>
                <li>The packet is copied to 3 simulated bridge threads.</li>
                <li>All 3 threads are held at a <code>CountDownLatch(1)</code> barrier.</li>
                <li><code>latch.countDown()</code> releases all 3 threads simultaneously against <code>/api/bridge/ingest</code>.</li>
                <li>
                  <strong>Verified Invariants:</strong>
                  <br />• 1 delivery succeeds with HTTP 200 (SETTLED).
                  <br />• 2 deliveries return DUPLICATE_DROPPED.
                  <br />• Alice balance drops by exactly ₹100.00, Bob credited exactly ₹100.00.
                </li>
              </ul>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-black/60 rounded-xl border border-slate-200 dark:border-slate-800/80 text-[11px] text-slate-600 dark:text-slate-400">
              <span className="text-slate-500 block mb-1">To execute this test locally:</span>
              <code className="text-emerald-600 dark:text-emerald-400 select-all font-bold">
                .\mvnw.cmd test -Dtest=IdempotencyConcurrencyTest
              </code>
            </div>
          </div>

          {/* Test Code Viewer */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-black/90 border border-slate-200 dark:border-slate-800 text-[11px] text-slate-800 dark:text-slate-300 overflow-x-auto leading-relaxed shadow-inner">
            <pre>
{`@Test
void singlePacketDeliveredByThreeBridgesSettlesExactlyOnce() 
    throws Exception {
    
    // Starting balances: Alice = ₹5000, Bob = ₹1000
    BigDecimal aliceBefore = accounts.findById("alice@demo").get().getBalance();
    MeshPacket packet = demoService.createPacket("alice@demo", "bob@demo", 
                                                new BigDecimal("100.00"), "1111", 5);

    CountDownLatch startGate = new CountDownLatch(1);
    AtomicInteger successCount = new AtomicInteger(0);

    for (int i = 0; i < 3; i++) {
        executor.submit(() -> {
            startGate.await(); // Release all 3 at exact same moment
            var res = bridge.ingest(packet.getCiphertext());
            if (res.getStatus().equals("SETTLED")) successCount.incrementAndGet();
        });
    }

    startGate.countDown(); // Fire simultaneous race
    executor.awaitTermination(2, TimeUnit.SECONDS);

    // Assertions
    assertEquals(1, successCount.get()); // Exactly one succeeded!
    assertEquals(aliceBefore.subtract(new BigDecimal("100.00")), 
                 accounts.findById("alice@demo").get().getBalance());
}`}
            </pre>
          </div>
        </div>
      </div>

      {/* Complete Test Cases Matrix */}
      <div className="space-y-4">
        <div>
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
            Automated Audit Suite
          </span>
          <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white mt-1">
            Formal Test Case Execution Matrix
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Official test suite results verifying cryptography, thread safety, financial limits, and timestamp freshness.
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-950/70 shadow-xl">
          <table className="w-full text-xs font-mono">
            <thead className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 text-[11px]">
              <tr>
                <th className="py-3 px-4 text-left">Test ID</th>
                <th className="py-3 px-4 text-left">Test Description & Concurrency Target</th>
                <th className="py-3 px-4 text-left">Expected Result</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-[11px]">
              {testSuiteResults.map((tc) => (
                <tr key={tc.testId} className="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                  <td className="py-3 px-4 font-bold text-emerald-600 dark:text-emerald-400">{tc.testId}</td>
                  <td className="py-3 px-4">
                    <span className="text-slate-900 dark:text-white font-semibold block">{tc.name}</span>
                    <span className="text-[10px] text-slate-500 font-sans block mt-0.5">{tc.concurrency}</span>
                  </td>
                  <td className="py-3 px-4 text-slate-600 dark:text-slate-300 max-w-xs">{tc.expected}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                      {tc.result}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right text-slate-500 dark:text-slate-400">{tc.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <Link to="/implementation" className="text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold">
          ← Back to Implementation
        </Link>
        <Link
          to="/simulator"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 transition-all shadow-md shadow-emerald-500/20"
        >
          <span>Next: Live Mesh Simulator</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
