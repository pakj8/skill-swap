import { useQuery, useMutation } from "@apollo/client";
import { useState } from "react";
import AppShell from "../../components/layout/AppShell";
import {
  GET_MY_SESSIONS,
  GET_ME,
  ACCEPT_SESSION,
  CANCEL_SESSION,
} from "../../lib/queries";
import { useAuth } from "../../hooks/useAuth";
import { format } from "date-fns";
import clsx from "clsx";
import { formatDate } from "@/constant/constant";

const STATUS_MAP = {
  pending: { label: "Awaiting teacher", style: "badge-amber" },
  confirmed: { label: "Confirmed", style: "badge-green" },
  awaiting_confirmation: {
    label: "Needs confirmation",
    style:
      "bg-orange-100 border border-orange-200 text-orange-700 rounded-full px-3 py-1 text-xs font-bold",
  },
  completed: { label: "Completed", style: "badge-green" },
  cancelled: {
    label: "Cancelled",
    style:
      "bg-[#F3F4F6] border border-[#E5E7EB] text-[#9CA3AF] rounded-full px-3 py-1 text-xs font-bold",
  },
  voided: {
    label: "Voided",
    style:
      "bg-[#F3F4F6] border border-[#E5E7EB] text-[#9CA3AF] rounded-full px-3 py-1 text-xs font-bold",
  },
  teacher_noshow: { label: "Teacher no-show", style: "badge-red" },
  learner_noshow: { label: "Learner no-show", style: "badge-red" },
};

function SessionCard({ session, currentUserId }) {
  const isTeacher = session.teacher.id === currentUserId;
  const other = isTeacher ? session.learner : session.teacher;
  const status = STATUS_MAP[session.status] || {
    label: session.status,
    style: "badge-amber",
  };
  const [acceptSession, { loading: accepting }] = useMutation(ACCEPT_SESSION, {
    refetchQueries: [{ query: GET_MY_SESSIONS }],
  });
  const [cancelSession, { loading: cancelling }] = useMutation(CANCEL_SESSION, {
    refetchQueries: [{ query: GET_MY_SESSIONS }, { query: GET_ME }],
  });

  const canAccept = isTeacher && session.status === "pending";
  const canCancel = ["pending", "confirmed"].includes(session.status);
  console.log(other);

  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="font-black text-[#1A1A2E]">{session.skill}</p>
          <p className="text-sm text-[#6B7280]">
            {isTeacher ? "Teaching" : "Learning from"} {other?.name}
          </p>
        </div>
        <span className={status.style}>{status.label}</span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm mb-4">
        <div>
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-1">
            Date
          </p>
          <p className="font-semibold text-[#1A1A2E]">
            {/* {session.scheduledAt && !isNaN(new Date(session.scheduledAt))
              ? format(new Date(session.scheduledAt), "MMMM d, yyyy")
              : "Date not set"} */}
            {formatDate(session.scheduledAt)}
          </p>
        </div>
        <div>
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-1">
            Duration
          </p>
          <p className="font-semibold text-[#1A1A2E]">
            {session.durationHours}h
          </p>
        </div>
        <div>
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-1">
            Credits
          </p>
          <p className="font-semibold text-[#1A1A2E]">
            {session.creditsAtStake}
            <span className="text-[#9CA3AF] font-normal text-xs ml-1">
              {session.creditsTransferred
                ? "(transferred)"
                : session.creditsLocked
                ? "(locked)"
                : ""}
            </span>
          </p>
        </div>
        {session.location && (
          <div>
            <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-1">
              Location
            </p>
            <p className="font-semibold text-[#1A1A2E] text-xs">
              {session.location}
            </p>
          </div>
        )}
      </div>

      {session.meetLink && (
        <a
          href={session.meetLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center text-sm text-brand border-2 border-brand-mid rounded-xl py-2 mb-4 hover:bg-brand-light transition-colors font-semibold"
        >
          🎥 Join meeting
        </a>
      )}

      {session.status === "awaiting_confirmation" && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-3 mb-4">
          <p className="text-xs font-bold text-orange-700">
            {isTeacher && !session.teacherConfirmed
              ? "⏰ Go to dashboard to confirm this session"
              : !isTeacher && !session.learnerConfirmed
              ? "⏰ Go to dashboard to confirm this session"
              : "⏳ Waiting for the other party to confirm"}
          </p>
        </div>
      )}

      {session.topicsCovered?.length > 0 && (
        <div className="mb-4">
          <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-2">
            Topics covered
          </p>
          <div className="flex flex-wrap gap-1.5">
            {session.topicsCovered.map((t) => (
              <span key={t} className="chip-teach">
                {t}
              </span>
            ))}
          </div>
        </div>
      )}

      {session.learnerReview && (
        <div className="bg-[#F7F7FF] rounded-xl px-4 py-3 mb-4">
          <p className="text-xs text-[#6B7280] italic">
            {session.learnerReview}
          </p>
          {session.learnerRating && (
            <p className="text-xs text-amber-500 mt-1">
              {"★".repeat(session.learnerRating)}
            </p>
          )}
        </div>
      )}

      <div className="flex gap-2">
        {canAccept && (
          <button
            onClick={() =>
              acceptSession({ variables: { sessionId: session.id } })
            }
            disabled={accepting}
            className="btn-primary flex-1 text-sm"
          >
            {accepting ? "Accepting..." : "Accept session"}
          </button>
        )}
        {canCancel && (
          <button
            onClick={() => {
              if (confirm("Cancel this session?"))
                cancelSession({ variables: { sessionId: session.id } });
            }}
            disabled={cancelling}
            className="btn-ghost flex-1 text-sm"
          >
            {cancelling ? "Cancelling..." : "Cancel"}
          </button>
        )}
      </div>
    </div>
  );
}

const TABS = [
  { key: "all", label: "All" },
  { key: "teaching", label: "Teaching" },
  { key: "learning", label: "Learning" },
  { key: "completed", label: "Completed" },
];

export default function Sessions() {
  const { loading: authLoading } = useAuth();
  const { data: meData } = useQuery(GET_ME);
  const [tab, setTab] = useState("all");
  const { data, loading } = useQuery(GET_MY_SESSIONS, {
    variables: {
      role:
        tab === "teaching"
          ? "teacher"
          : tab === "learning"
          ? "learner"
          : undefined,
      status: tab === "completed" ? "completed" : undefined,
    },
  });
  const sessions = data?.mySessions || [];

  if (authLoading) return null;

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-black text-[#1A1A2E]">Sessions</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Manage your teaching and learning sessions
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border-2 border-[#E5E7EB] rounded-xl p-1 mb-6">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={clsx(
                "flex-1 py-2 text-sm font-bold rounded-lg capitalize transition-all",
                tab === t.key
                  ? "bg-brand text-white border-b-2 border-brand-dark"
                  : "text-[#6B7280] hover:text-[#1A1A2E]"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading && (
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="card p-6 animate-pulse h-48" />
            ))}
          </div>
        )}

        {!loading && sessions.length === 0 && (
          <div className="card p-10 text-center">
            <p className="text-4xl mb-3">📅</p>
            <h3 className="font-black text-[#1A1A2E] mb-1">No sessions yet</h3>
            <p className="text-sm text-[#6B7280] mb-5">
              Find someone to learn from or wait for someone to book you
            </p>
            <a href="/matches" className="btn-primary text-sm px-6">
              Find matches →
            </a>
          </div>
        )}

        <div className="space-y-4">
          {sessions.map((s) => (
            <SessionCard
              key={s.id}
              session={s}
              currentUserId={meData?.me?.id}
            />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
