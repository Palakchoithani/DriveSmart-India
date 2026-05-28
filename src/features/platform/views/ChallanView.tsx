"use client";

import { useEffect, useMemo, useState } from "react";
import { BellRing, ReceiptText } from "lucide-react";
import { ChallanRecord, ThemeMode } from "../types";
import { classNames, filterChallans, formatCurrency } from "../utils";

type ChallanViewProps = {
  theme: ThemeMode;
  rows: ChallanRecord[];
  externalQuery?: string;
};

export default function ChallanView({ theme, rows, externalQuery = "" }: ChallanViewProps) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | ChallanRecord["status"]>("all");
  const [selected, setSelected] = useState<ChallanRecord | null>(rows[0] ?? null);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [payments, setPayments] = useState<Record<string, "pending" | "paid" | "overdue">>({});

  const isLight = theme === "light";

  const normalizedRows = useMemo(() => rows.map((row) => ({ ...row, status: payments[row.id] ?? row.status })), [rows, payments]);

  const filtered = useMemo(() => filterChallans(normalizedRows, status, query), [normalizedRows, status, query]);

  useEffect(() => {
    if (externalQuery.trim()) {
      setQuery(externalQuery);
    }
  }, [externalQuery]);

  const totalPending = filtered.filter((row) => row.status === "pending" || row.status === "overdue").reduce((sum, row) => sum + row.amount, 0);

  const payChallan = async (id: string) => {
    setPayingId(id);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setPayments((current) => ({ ...current, [id]: "paid" }));
    setPayingId(null);
  };

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>Challan tracking system</p>
        <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Pending violations, reminders, and prevention recommendations.</h1>
      </div>

      <div className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
        <div className="grid gap-3 md:grid-cols-3">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search challan ID, city, reason"
            className={classNames("rounded-lg border px-3 py-2.5 text-sm outline-none", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
          />
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as "all" | ChallanRecord["status"])}
            className={classNames("rounded-lg border px-3 py-2.5 text-sm", isLight ? "border-[#E5E7EB]" : "border-slate-700 bg-slate-800 text-slate-100")}
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
            <option value="paid">Paid</option>
          </select>
          <div className={classNames("rounded-lg border px-3 py-2.5 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#0B1324]" : "border-slate-700 bg-slate-800 text-slate-100")}>
            Pending value: {formatCurrency(totalPending)}
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className={classNames("overflow-hidden rounded-xl border", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <table className="w-full text-left text-sm">
            <thead className={classNames(isLight ? "bg-[#F8FAFC] text-[#6B7280]" : "bg-slate-800 text-slate-300")}>
              <tr>
                <th className="px-4 py-3 font-semibold">Challan ID</th>
                <th className="px-4 py-3 font-semibold">City</th>
                <th className="px-4 py-3 font-semibold">Reason</th>
                <th className="px-4 py-3 font-semibold">Amount</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className={classNames("divide-y", isLight ? "divide-[#E5E7EB]" : "divide-slate-700")}>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className={classNames("px-4 py-8 text-center", isLight ? "text-[#6B7280]" : "text-slate-300")}>No challans match current filters.</td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.id} className={classNames("cursor-pointer transition", selected?.id === row.id ? isLight ? "bg-[#EFF6FF]" : "bg-slate-800" : isLight ? "hover:bg-[#F8FAFC]" : "hover:bg-slate-800")} onClick={() => setSelected(row)}>
                    <td className={classNames("px-4 py-3 font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{row.id}</td>
                    <td className={classNames("px-4 py-3", isLight ? "text-[#6B7280]" : "text-slate-300")}>{row.city}</td>
                    <td className={classNames("px-4 py-3", isLight ? "text-[#6B7280]" : "text-slate-300")}>{row.reason}</td>
                    <td className={classNames("px-4 py-3", isLight ? "text-[#6B7280]" : "text-slate-300")}>{formatCurrency(row.amount)}</td>
                    <td className="px-4 py-3">
                      <span className={classNames("rounded-full px-2.5 py-1 text-xs font-semibold", row.status === "paid" ? "bg-[#ECFDF5] text-[#22C55E]" : row.status === "overdue" ? "bg-[#FEF2F2] text-[#DC2626]" : "bg-[#FEF3C7] text-[#D97706]")}>{row.status}</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <aside className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <div className="flex items-center justify-between">
            <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Selected challan</p>
            <ReceiptText className="h-4 w-4 text-[#0F2B5B]" />
          </div>

          {selected ? (
            <div className="mt-3 space-y-2">
              <div className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>ID: {selected.id}</div>
              <div className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>Issued: {selected.issuedAt}</div>
              <div className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>Reason: {selected.reason}</div>
              <div className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>Amount: {formatCurrency(selected.amount)}</div>

              <button
                disabled={selected.status === "paid" || payingId === selected.id}
                onClick={() => void payChallan(selected.id)}
                className={classNames("mt-2 w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white", selected.status === "paid" || payingId === selected.id ? "cursor-not-allowed bg-slate-400" : isLight ? "bg-[#071B3B] hover:bg-[#0F2B5B]" : "bg-slate-100 text-slate-900 hover:bg-white")}
              >
                {selected.status === "paid" ? "Already paid" : payingId === selected.id ? "Processing payment..." : "Pay challan"}
              </button>

              <div className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-white text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
                <BellRing className="mr-1 inline h-4 w-4 text-[#D97706]" />
                Prevention tip: reduce speed 400m before enforcement camera clusters.
              </div>
            </div>
          ) : (
            <div className={classNames("mt-3 rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
              Select a challan from the table to inspect and pay.
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
