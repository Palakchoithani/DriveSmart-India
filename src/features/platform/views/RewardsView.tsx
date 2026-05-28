"use client";

import { useMemo, useState } from "react";
import { Gift, Star, Trophy } from "lucide-react";
import { RewardRecord, ThemeMode } from "../types";
import { classNames } from "../utils";

type RewardsViewProps = {
  theme: ThemeMode;
  items: RewardRecord[];
};

export default function RewardsView({ theme, items }: RewardsViewProps) {
  const isLight = theme === "light";
  const [redeemingId, setRedeemingId] = useState<string | null>(null);
  const [redeemed, setRedeemed] = useState<string[]>([]);

  const totalPoints = useMemo(() => items.reduce((sum, row) => sum + row.points, 0), [items]);

  const redeem = async (id: string) => {
    setRedeemingId(id);
    await new Promise((resolve) => setTimeout(resolve, 650));
    setRedeemingId(null);
    setRedeemed((current) => [...current, id]);
  };

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <p className={classNames("text-xs font-semibold uppercase tracking-[0.28em]", isLight ? "text-[#6B7280]" : "text-slate-400")}>Safe driving rewards</p>
        <h1 className={classNames("text-3xl font-semibold tracking-tight", isLight ? "text-[#0B1324]" : "text-slate-100")}>Points, badges, and redemption with real product behavior.</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <p className={classNames("text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>Total points</p>
          <p className={classNames("mt-2 text-3xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{totalPoints}</p>
        </article>
        <article className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <p className={classNames("text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>Current tier</p>
          <p className={classNames("mt-2 text-3xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Platinum</p>
        </article>
        <article className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <p className={classNames("text-sm", isLight ? "text-[#6B7280]" : "text-slate-300")}>Insurance cashback pool</p>
          <p className={classNames("mt-2 text-3xl font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>₹6,400</p>
        </article>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_1fr]">
        <div className="space-y-3">
          {items.map((item) => {
            const alreadyRedeemed = redeemed.includes(item.id);
            return (
              <article key={item.id} className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>{item.title}</p>
                    <p className={classNames("text-xs", isLight ? "text-[#6B7280]" : "text-slate-400")}>Unlocked: {item.unlockedAt}</p>
                  </div>
                  <span className={classNames("rounded-full px-2.5 py-1 text-xs font-semibold", item.category === "cashback" ? "bg-[#ECFDF5] text-[#22C55E]" : item.category === "discount" ? "bg-[#EFF6FF] text-[#0F2B5B]" : "bg-[#FEF3C7] text-[#D97706]")}>{item.points} pts</span>
                </div>
                <button
                  onClick={() => void redeem(item.id)}
                  disabled={alreadyRedeemed || redeemingId === item.id}
                  className={classNames("mt-3 rounded-lg px-3 py-2 text-sm font-semibold text-white", alreadyRedeemed || redeemingId === item.id ? "cursor-not-allowed bg-slate-400" : isLight ? "bg-[#071B3B] hover:bg-[#0F2B5B]" : "bg-slate-100 text-slate-900 hover:bg-white")}
                >
                  {alreadyRedeemed ? "Redeemed" : redeemingId === item.id ? "Redeeming..." : "Redeem"}
                </button>
              </article>
            );
          })}
        </div>

        <aside className={classNames("rounded-xl border p-4", isLight ? "border-[#E5E7EB] bg-white" : "border-slate-700 bg-slate-900")}>
          <p className={classNames("text-sm font-semibold", isLight ? "text-[#0B1324]" : "text-slate-100")}>Leaderboard and milestones</p>
          <div className="mt-3 space-y-2">
            {[
              "1. Priya Mehta - 97 safety score",
              "2. Deepa Nair - 96 safety score",
              "3. Suresh Kumar - 94 safety score",
            ].map((line) => (
              <div key={line} className={classNames("rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
                <Trophy className="mr-1 inline h-4 w-4 text-[#D97706]" />
                {line}
              </div>
            ))}
          </div>
          <div className={classNames("mt-4 rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
            <Star className="mr-1 inline h-4 w-4 text-[#22C55E]" />
            Next milestone: maintain score above 90 for 14 days to unlock additional insurance discount.
          </div>
          <div className={classNames("mt-3 rounded-lg border p-3 text-sm", isLight ? "border-[#E5E7EB] bg-[#F8FAFC] text-[#6B7280]" : "border-slate-700 bg-slate-800 text-slate-300")}>
            <Gift className="mr-1 inline h-4 w-4 text-[#0F2B5B]" />
            Redeemed rewards are applied to fuel wallet or policy renewal credits automatically.
          </div>
        </aside>
      </div>
    </section>
  );
}
