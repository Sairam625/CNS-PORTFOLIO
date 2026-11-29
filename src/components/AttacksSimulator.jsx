import React, { useState } from "react";
import { attackScenarios } from "../data/projectData";
import { sounds } from "../utils/sound";
import {
  Bug,
  ShieldAlert,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertOctagon,
  Terminal,
  ShieldCheck,
  Radio,
  FileCode,
  ArrowRight
} from "lucide-react";

export default function AttacksSimulator() {
  const [selectedAttack, setSelectedAttack] = useState(attackScenarios[0]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [attackOutput, setAttackOutput] = useState(null);

  const handleSelect = (scenario) => {
    sounds.playClick();
    setSelectedAttack(scenario);
    setCurrentStep(0);
    setIsRunning(false);
    setAttackOutput(null);
  };

  const executeAttack = async () => {
    sounds.playClick();
    setIsRunning(true);
    setCurrentStep(1);
    setAttackOutput(null);

    // Step 2 delay
    await new Promise((r) => setTimeout(r, 600));
    setCurrentStep(2);
    sounds.playHop();

    // Step 3 delay
    await new Promise((r) => setTimeout(r, 700));
    setCurrentStep(3);

    // Interception / Failure
    await new Promise((r) => setTimeout(r, 600));
    sounds.playAlert();
    setIsRunning(false);
    setAttackOutput(selectedAttack.expectedOutcome);
  };

  const resetAttack = () => {
    sounds.playClick();
    setCurrentStep(0);
    setIsRunning(false);
    setAttackOutput(null);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-6 shadow-2xl glass-card text-slate-900 dark:text-white">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <Bug className="w-5 h-5 text-rose-500" />
            <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
              Executable Security Attack Simulator
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Simulate real adversarial vectors against the hybrid encryption, idempotency cache, and ledger engine.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-mono bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 font-semibold self-start sm:self-auto">
          4 Native Scenarios
        </span>
      </div>

      {/* Scenario Selector Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 py-6 border-b border-slate-100 dark:border-slate-800/80">
        {attackScenarios.map((scenario) => {
          const isSelected = selectedAttack.id === scenario.id;
          return (
            <button
              key={scenario.id}
              onClick={() => handleSelect(scenario)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isSelected
                  ? "bg-rose-500/15 border-rose-500/50 shadow-lg shadow-rose-500/10"
                  : "bg-white dark:bg-slate-950/60 border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-semibold ${
                    scenario.badgeColor === "red"
                      ? "bg-rose-500/20 text-rose-700 dark:text-rose-300"
                      : scenario.badgeColor === "amber"
                      ? "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                      : scenario.badgeColor === "orange"
                      ? "bg-orange-500/20 text-orange-700 dark:text-orange-300"
                      : "bg-purple-500/20 text-purple-700 dark:text-purple-300"
                  }`}
                >
                  {scenario.badge}
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  {scenario.category}
                </span>
              </div>
              <h4 className="font-semibold text-xs text-slate-900 dark:text-white truncate">
                {scenario.title}
              </h4>
            </button>
          );
        })}
      </div>

      {/* Interactive Execution Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
        
        {/* Left: Objective & Step-by-Step Stepper (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400 block">
              Attacker Objective
            </span>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {selectedAttack.objective}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 pb-1">
              <span>Attack Execution Steps</span>
              <span>{currentStep} / {selectedAttack.executionSteps.length} Completed</span>
            </div>

            <div className="space-y-2">
              {selectedAttack.executionSteps.map((stepDesc, idx) => {
                const isPassed = currentStep > idx;
                const isCurrent = currentStep === idx && isRunning;
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 p-3 rounded-lg border text-xs transition-all ${
                      isCurrent
                        ? "bg-rose-500/20 border-rose-500 text-rose-900 dark:text-rose-200 font-medium scale-[1.01]"
                        : isPassed
                        ? "bg-slate-50 dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                        : "bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800/40 text-slate-400 dark:text-slate-600"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono shrink-0 font-bold ${
                        isCurrent
                          ? "bg-rose-500 text-white animate-pulse"
                          : isPassed
                          ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30"
                          : "bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-500"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{stepDesc}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={executeAttack}
              disabled={isRunning}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-all shadow-md ${
                isRunning
                  ? "bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed"
                  : "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/20"
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isRunning ? "Simulating Exploit..." : "Launch Attack Simulation"}</span>
            </button>

            <button
              onClick={resetAttack}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono flex items-center gap-1.5 transition-colors border border-slate-200 dark:border-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Right: Defense Explanation & Backend Response (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Defense Mechanism Card */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-2">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>System Defense Mechanism</span>
            </span>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {selectedAttack.backendDefense}
            </p>
          </div>

          {/* Server Response Terminal Output */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-200 p-4 font-mono text-xs space-y-2 shadow-inner">
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2 text-[10px]">
              <span className="flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>Spring Boot Ingestion Log</span>
              </span>
              <span>HTTP /api/bridge/ingest</span>
            </div>

            {attackOutput ? (
              <div className="space-y-2 text-[11px] animate-in fade-in duration-150">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">Status:</span>
                  <span
                    className={`font-bold px-1.5 py-0.5 rounded text-[10px] ${
                      attackOutput.status === "REJECTED"
                        ? "bg-rose-500/20 text-rose-400"
                        : "bg-amber-500/20 text-amber-400"
                    }`}
                  >
                    {attackOutput.status} (HTTP {attackOutput.httpCode})
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 block">Reason:</span>
                  <span className="text-rose-300 font-semibold">{attackOutput.reason}</span>
                </div>

                {attackOutput.exception && (
                  <div>
                    <span className="text-slate-400 block">Exception:</span>
                    <span className="text-amber-300 break-all">{attackOutput.exception}</span>
                  </div>
                )}

                {attackOutput.hash && (
                  <div>
                    <span className="text-slate-400 block">Identified SHA-256 Hash:</span>
                    <span className="text-cyan-400 break-all">{attackOutput.hash}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Financial Impact:</span>
                  <span className="text-emerald-400 font-semibold block">{attackOutput.ledgerImpact}</span>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center text-slate-500">
                <AlertOctagon className="w-6 h-6 mx-auto mb-2 opacity-40 text-rose-400" />
                <p className="text-[11px]">Click "Launch Attack Simulation" to inspect backend rejection.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
