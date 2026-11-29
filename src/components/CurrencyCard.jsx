import React from "react";
import { IndianRupee, ArrowUpRight, ArrowDownLeft, ShieldCheck } from "lucide-react";

export function CurrencyBadge({ amount, className = "" }) {
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2
  }).format(amount);

  return (
    <span className={`inline-flex items-center font-finance font-bold ${className}`}>
      {formatted}
    </span>
  );
}

export default function CurrencyCard({ account, onSend, isSelected }) {
  return (
    <div
      className={`relative rounded-2xl p-5 border transition-all duration-200 glass-card ${
        isSelected
          ? "border-emerald-500 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/40"
          : "border-slate-200 dark:border-slate-800/80 hover:border-emerald-500/40"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-center text-xl shadow-inner">
            {account.avatar || "👤"}
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">{account.name}</h4>
            <p className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-medium">{account.vpa}</p>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          PIN: ****
        </span>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800/60 flex items-end justify-between">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">
            Available Balance
          </span>
          <div className="text-xl font-bold font-finance text-slate-900 dark:text-white flex items-center gap-1">
            <CurrencyBadge amount={account.balance || account.initialBalance} />
          </div>
        </div>

        {onSend && (
          <button
            onClick={() => onSend(account)}
            className="px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-500/30 flex items-center gap-1 transition-all cursor-pointer"
          >
            <span>Send ₹</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="mt-2 text-[10px] text-slate-500 flex items-center gap-1">
        <ShieldCheck className="w-3 h-3 text-emerald-500" />
        <span>Optimistic Lock @Version Protected</span>
      </div>
    </div>
  );
}
