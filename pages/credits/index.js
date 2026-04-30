import { useQuery } from "@apollo/client";
import AppShell from "../../components/layout/AppShell";
import { GET_CREDIT_HISTORY, GET_ME } from "../../lib/queries";
import { useAuth } from "../../hooks/useAuth";
import { format } from "date-fns";
import clsx from "clsx";

const TYPE_CONFIG = {
  earn: {
    label: "Earned",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
    sign: "+",
  },
  spend: {
    label: "Spent",
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200",
    sign: "-",
  },
  escrow_lock: {
    label: "Locked",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    sign: "🔒",
  },
  escrow_release: {
    label: "Released",
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
    sign: "+",
  },
  refund: {
    label: "Refunded",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    sign: "↩",
  },
  penalty: {
    label: "Penalty",
    color: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-200",
    sign: "-",
  },
  bonus: {
    label: "Bonus",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    sign: "+",
  },
  signup_bonus: {
    label: "Signup bonus",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
    sign: "+",
  },
};

const WEEKLY_CAP = 5;

export default function Credits() {
  const { loading: authLoading } = useAuth();
  const { data: meData } = useQuery(GET_ME);
  const { data, loading } = useQuery(GET_CREDIT_HISTORY);
  const me = meData?.me;
  const history = data?.myCreditHistory || [];

  if (authLoading) return null;

  const pct = Math.min(
    100,
    ((me?.weeklyCreditsEarned || 0) / WEEKLY_CAP) * 100
  );

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-black text-[#1A1A2E]">Credits</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Your knowledge economy dashboard
          </p>
        </div>

        {/* Balance card */}
        <div className="card p-6 mb-6 border-2 border-brand-mid">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs font-bold text-[#6B7280] mb-1">
                Current balance
              </p>
              <p className="text-5xl font-black text-brand">
                {me?.credits ?? 0}
              </p>
              <p className="text-sm text-[#9CA3AF] mt-1">credits</p>
            </div>
            <div className="text-right">
              <div className="w-16 h-16 rounded-2xl bg-brand flex items-center justify-center border-b-4 border-brand-dark">
                <span className="text-white font-black text-2xl">✦</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              {
                label: "Earned all time",
                value: me?.totalSessionsTaught ?? 0,
                suffix: "sessions taught",
              },
              {
                label: "This week earned",
                value: me?.weeklyCreditsEarned ?? 0,
                suffix: `/ ${WEEKLY_CAP} cap`,
              },
              {
                label: "Sessions learned",
                value: me?.totalSessionsLearned ?? 0,
                suffix: "total",
              },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-[#F7F7FF] rounded-xl p-3 text-center"
              >
                <p className="text-lg font-black text-[#1A1A2E]">{s.value}</p>
                <p className="text-[10px] text-[#9CA3AF] font-medium mt-0.5">
                  {s.label}
                </p>
                <p className="text-[9px] text-[#C4C9D4]">{s.suffix}</p>
              </div>
            ))}
          </div>

          {/* Weekly cap bar */}
          <div>
            <div className="flex justify-between text-xs text-[#9CA3AF] mb-2">
              <span className="font-bold">Weekly earning cap</span>
              <span>
                {WEEKLY_CAP - (me?.weeklyCreditsEarned || 0)} credits remaining
                this week
              </span>
            </div>
            <div className="h-3 bg-[#F3F4F6] rounded-full overflow-hidden">
              <div
                className="h-full bg-brand rounded-full transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            {(me?.weeklyCreditsEarned || 0) >= WEEKLY_CAP && (
              <p className="text-xs text-amber-600 font-medium mt-2">
                Weekly cap reached. Resets next Monday.
              </p>
            )}
          </div>
        </div>

        {/* How credits work */}
        <div className="card p-5 mb-6 bg-brand-light border-brand-mid">
          <p className="text-xs font-black text-brand uppercase tracking-widest mb-3">
            How credits work
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                action: "Teach 1 hour",
                result: "+1 credit (from platform)",
                icon: "🎓",
              },
              {
                action: "Learn 1 hour",
                result: "-1 credit (to platform)",
                icon: "📚",
              },
              { action: "Teacher no-show", result: "-1 penalty", icon: "❌" },
              {
                action: "Weekly cap",
                result: "Max 5 credits / week",
                icon: "📊",
              },
            ].map((r) => (
              <div key={r.action} className="flex items-start gap-2">
                <span className="text-base">{r.icon}</span>
                <div>
                  <p className="text-xs font-bold text-[#1A1A2E]">{r.action}</p>
                  <p className="text-xs text-brand font-semibold">{r.result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* History */}
        <div>
          <h2 className="font-black text-[#1A1A2E] mb-4">
            Transaction history
          </h2>

          {loading && (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="card p-4 animate-pulse h-16" />
              ))}
            </div>
          )}

          {!loading && history.length === 0 && (
            <div className="card p-8 text-center">
              <p className="text-3xl mb-3">💳</p>
              <p className="font-black text-[#1A1A2E] mb-1">
                No transactions yet
              </p>
              <p className="text-sm text-[#6B7280]">
                Teach a session to earn your first credit
              </p>
            </div>
          )}

          <div className="space-y-2">
            {history.map((tx) => {
              const cfg = TYPE_CONFIG[tx.type] || {
                label: tx.type,
                color: "text-[#6B7280]",
                bg: "bg-white",
                border: "border-[#E5E7EB]",
                sign: "",
              };
              const isPositive = tx.amount > 0;
              return (
                <div
                  key={tx.id}
                  className={clsx(
                    "card p-4 flex items-center justify-between border",
                    cfg.border,
                    cfg.bg
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={clsx(
                        "w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black",
                        cfg.bg,
                        "border",
                        cfg.border
                      )}
                    >
                      {cfg.sign}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1A1A2E]">
                        {cfg.label}
                        {tx.session?.skill ? ` — ${tx.session.skill}` : ""}
                      </p>
                      <p className="text-xs text-[#9CA3AF]">
                        {tx.description || ""}
                        {" · "}
                        {/* {format(new Date(tx.createdAt), "MMM d, h:mm a")} */}

                        {tx.createdAt && !isNaN(new Date(tx.createdAt))
                          ? format(new Date(tx.createdAt), "MMM d, h:mm a")
                          : "—"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={clsx(
                        "text-base font-black",
                        isPositive ? "text-green-600" : "text-red-500"
                      )}
                    >
                      {isPositive ? "+" : ""}
                      {tx.amount}
                    </p>
                    <p className="text-xs text-[#9CA3AF]">
                      bal: {tx.balanceAfter}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
