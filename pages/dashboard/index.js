import { useQuery, useMutation } from "@apollo/client";
import AppShell from "../../components/layout/AppShell";
import {
  GET_ME,
  GET_PENDING_CONFIRMATIONS,
  CONFIRM_SESSION,
} from "../../lib/queries";
import { useAuth } from "../../hooks/useAuth";
import Link from "next/link";
import { useState } from "react";
// import StarRating from "../../components/ui/StarRating";

const WEEKLY_CAP = 5;

function CreditBar({ user }) {
  const pct = Math.min(
    100,
    ((user?.weeklyCreditsEarned || 0) / WEEKLY_CAP) * 100
  );
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-[#6B7280] font-medium mb-1">
            Your balance
          </p>
          <p className="text-4xl font-black text-[#1A1A2E]">
            {user?.credits ?? 0}{" "}
            <span className="text-base font-medium text-[#6B7280]">
              credits
            </span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-[#6B7280] font-medium mb-1">
            This week earned
          </p>
          <p className="text-2xl font-black text-[#1A1A2E]">
            {user?.weeklyCreditsEarned ?? 0}
            <span className="text-sm font-medium text-[#9CA3AF]">
              {" "}
              / {WEEKLY_CAP}
            </span>
          </p>
        </div>
      </div>
      <div>
        <div className="flex justify-between text-xs text-[#9CA3AF] mb-1.5">
          <span>Weekly earning cap</span>
          <span>{WEEKLY_CAP - (user?.weeklyCreditsEarned || 0)} remaining</span>
        </div>
        <div className="h-2 bg-[#F3F4F6] rounded-full overflow-hidden">
          <div
            className="h-full bg-brand rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        {(user?.weeklyCreditsEarned || 0) >= WEEKLY_CAP && (
          <p className="text-xs text-amber-600 mt-1.5">
            Weekly cap reached — resets Monday
          </p>
        )}
      </div>
    </div>
  );
}

function ConfirmCard({ session, currentUserId, onDone }) {
  const isTeacher = session.teacher.id === currentUserId;
  const other = isTeacher ? session.learner : session.teacher;
  const myConfirmed = isTeacher
    ? session.teacherConfirmed
    : session.learnerConfirmed;
  const otherConfirmed = isTeacher
    ? session.learnerConfirmed
    : session.teacherConfirmed;
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [topics, setTopics] = useState([]);
  const [topicInput, setTopicInput] = useState("");
  const [confirmSession, { loading }] = useMutation(CONFIRM_SESSION, {
    refetchQueries: ["GetPendingConfirmations", "GetMe"],
  });

  // const hoursLeft = Math.max(
  //   0,
  //   Math.round((new Date(session.confirmationDeadline) - new Date()) / 3600000)
  // );

  const hoursLeft = session.confirmationDeadline
    ? Math.max(
        0,
        Math.round(
          (new Date(session.confirmationDeadline) - new Date()) / 3600000
        )
      )
    : 48;

  if (myConfirmed) {
    return (
      <div className="card p-4 flex items-center gap-3 opacity-75">
        <span className="text-2xl">⏳</span>
        <div>
          <p className="text-sm font-bold text-[#1A1A2E]">
            Waiting for {other.name}
          </p>
          <p className="text-xs text-[#9CA3AF]">{hoursLeft}h left to confirm</p>
        </div>
      </div>
    );
  }

  async function confirm() {
    const { data } = await confirmSession({
      variables: {
        sessionId: session.id,
        rating: rating || undefined,
        review: !isTeacher && review ? review : undefined,
        topicsCovered: !isTeacher && topics.length ? topics : undefined,
      },
    });
    if (data.confirmSession.success) onDone?.(data.confirmSession);
  }

  function addTopic() {
    const t = topicInput.trim();
    if (t) {
      setTopics([...topics, t]);
      setTopicInput("");
    }
  }

  return (
    <div className="card p-5 space-y-4 border-2 border-amber-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-bold text-[#1A1A2E]">{session.skill}</p>
          <p className="text-sm text-[#6B7280]">with {other.name}</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-black text-green-600">
            {session.creditsAtStake}
          </p>
          <p className="text-xs text-[#9CA3AF]">credits</p>
        </div>
      </div>
      {otherConfirmed && (
        <div className="bg-green-50 border border-green-200 rounded-xl px-3 py-2 text-sm text-green-700 font-medium">
          ✅ {other.name} confirmed — your turn!
        </div>
      )}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-xs text-amber-700 font-medium">
        ⏰ Confirm within {hoursLeft} hours
      </div>
      <div>
        <p className="text-xs font-bold text-[#374151] mb-2">
          Rate this session
        </p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setRating(s)}
              className="text-2xl cursor-pointer"
              style={{ color: s <= rating ? "#F59E0B" : "#E5E7EB" }}
            >
              ★
            </button>
          ))}
        </div>{" "}
      </div>
      {!isTeacher && (
        <div>
          <p className="text-xs font-bold text-[#374151] mb-2">
            What did you learn?{" "}
            <span className="text-[#9CA3AF] font-normal">(required)</span>
          </p>
          <div className="flex gap-2">
            <input
              className="input-light flex-1 text-xs py-2"
              placeholder="e.g. Binary Search, DP..."
              value={topicInput}
              onChange={(e) => setTopicInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTopic()}
            />
            <button
              type="button"
              onClick={addTopic}
              className="btn-ghost text-xs px-3 py-2"
            >
              Add
            </button>
          </div>
          {topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {topics.map((t) => (
                <span key={t} className="chip-teach flex items-center gap-1">
                  {t}
                  <button
                    onClick={() => setTopics(topics.filter((x) => x !== t))}
                    className="text-brand hover:text-brand-dark"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
          <textarea
            className="input-light mt-3 text-xs resize-none"
            rows={2}
            placeholder="Leave a review (optional)"
            value={review}
            onChange={(e) => setReview(e.target.value)}
            maxLength={300}
          />
        </div>
      )}
      <button
        onClick={confirm}
        disabled={loading || (!isTeacher && topics.length === 0)}
        className="btn-primary w-full text-sm"
      >
        {loading
          ? "Confirming..."
          : isTeacher
          ? "✅ Confirm I taught this"
          : "✅ Confirm I attended"}
      </button>
      {!isTeacher && topics.length === 0 && (
        <p className="text-xs text-center text-[#9CA3AF]">
          Add at least one topic
        </p>
      )}
    </div>
  );
}

export default function Dashboard() {
  const { loading: authLoading, user: authUser } = useAuth();
  const { data: meData, loading: meLoading } = useQuery(GET_ME);
  const { data: pendingData } = useQuery(GET_PENDING_CONFIRMATIONS);
  const me = meData?.me;
  const pending = pendingData?.pendingConfirmations || [];
  const [toast, setToast] = useState("");

  function handleConfirmed(result) {
    setToast(
      result.creditsEarned
        ? `🎉 You earned ${result.creditsEarned} credit(s)!`
        : "✅ Confirmed! Waiting for the other side."
    );
    setTimeout(() => setToast(""), 4000);
  }

  if (authLoading || meLoading)
    return (
      <div className="min-h-screen bg-[#F7F7FF] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    );

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-6 py-10 space-y-6">
        {toast && (
          <div className="fixed top-4 right-4 bg-brand text-white px-5 py-3 rounded-2xl font-semibold text-sm z-50 shadow-lg border-b-4 border-brand-dark">
            {toast}
          </div>
        )}

        <div>
          <h1 className="text-2xl font-black text-[#1A1A2E]">
            Hey {me?.name?.split(" ")[0]} 👋
          </h1>
          <p className="text-[#6B7280] mt-1 text-sm">
            Here&apos;s what&apos;s happening on your campus
          </p>
        </div>

        <CreditBar user={me} />

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            {
              label: "Sessions taught",
              value: me?.totalSessionsTaught ?? 0,
              icon: "🎓",
            },
            {
              label: "Sessions learned",
              value: me?.totalSessionsLearned ?? 0,
              icon: "📚",
            },
            {
              label: "Rating",
              value: me?.totalRatings ? `⭐ ${me.rating}` : "New",
              icon: "✨",
            },
          ].map((s) => (
            <div key={s.label} className="card p-4 text-center">
              <p className="text-2xl mb-1">{s.icon}</p>
              <p className="text-xl font-black text-[#1A1A2E]">{s.value}</p>
              <p className="text-xs text-[#9CA3AF] font-medium mt-0.5">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Pending confirmations */}
        {pending.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <h2 className="font-black text-[#1A1A2E]">
                Needs your confirmation
              </h2>
              <span className="bg-red-100 text-red-600 text-xs font-black px-2 py-0.5 rounded-full">
                {pending.length}
              </span>
            </div>
            <div className="space-y-3">
              {pending.map((s) => (
                <ConfirmCard
                  key={s.id}
                  session={s}
                  currentUserId={me?.id}
                  onDone={handleConfirmed}
                />
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {me?.credits === 0 && (
          <div className="card p-8 text-center border-dashed border-2">
            <p className="text-4xl mb-3">🎓</p>
            <h3 className="font-black text-[#1A1A2E] mb-1">
              Start by teaching a skill
            </h3>
            <p className="text-sm text-[#6B7280] mb-5">
              Teach something you know to earn your first credits
            </p>
            <Link href="/matches" className="btn-primary text-sm px-6">
              Find people to teach →
            </Link>
          </div>
        )}

        {/* Quick links */}
        <div className="grid grid-cols-2 gap-4">
          <Link
            href="/matches"
            className="card p-5 hover:border-brand-mid transition-colors flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center text-2xl border-b-2 border-brand-mid">
              ⚡
            </div>
            <div>
              <p className="font-bold text-[#1A1A2E] text-sm">Find Matches</p>
              <p className="text-xs text-[#9CA3AF]">
                See who you can swap with
              </p>
            </div>
          </Link>
          <Link
            href="/sessions"
            className="card p-5 hover:border-brand-mid transition-colors flex items-center gap-4"
          >
            <div className="w-12 h-12 bg-[#FFFBEB] rounded-xl flex items-center justify-center text-2xl border-b-2 border-[#FDE68A]">
              📅
            </div>
            <div>
              <p className="font-bold text-[#1A1A2E] text-sm">My Sessions</p>
              <p className="text-xs text-[#9CA3AF]">
                View upcoming and past sessions
              </p>
            </div>
          </Link>
        </div>

        {/* Profile completion */}
        {me && (!me.skillsOffered?.length || !me.skillsWanted?.length) && (
          <div className="card p-5 border-2 border-amber-200 bg-amber-50">
            <p className="font-bold text-amber-800 mb-1">
              ⚠️ Complete your profile
            </p>
            <p className="text-xs text-amber-700 mb-3">
              Add your skills to start matching with other students
            </p>
            <Link
              href="/profile"
              className="text-xs font-bold text-brand hover:underline"
            >
              Update profile →
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
