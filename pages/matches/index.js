import { useQuery, useMutation } from "@apollo/client";
import { useState } from "react";
import AppShell from "../../components/layout/AppShell";
import {
  GET_MATCHES,
  GET_ME,
  BOOK_SESSION,
  GET_MY_SESSIONS,
} from "../../lib/queries";
import { useAuth } from "../../hooks/useAuth";

function BookModal({ teacher, skill, onClose, onBooked }) {
  const [form, setForm] = useState({
    durationHours: 1,
    scheduledAt: "",
    meetLink: "",
    location: "",
  });
  const [bookSession, { loading, error }] = useMutation(BOOK_SESSION, {
    refetchQueries: [{ query: GET_ME }, { query: GET_MY_SESSIONS }],
  });
  const [success, setSuccess] = useState(null);
  const creditCost = Math.ceil(form.durationHours);
  // eslint-disable-next-line react-hooks/purity
  // const minDate = new Date(Date.now() + 3600000).toISOString().slice(0, 16);
  const minDate = new Date(Date.now() + 60000).toISOString().slice(0, 16);
  const [formError, setFormError] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      const { data } = await bookSession({
        variables: {
          teacherId: teacher.id,
          skill: skill.name,
          category: skill.category || "Tech",
          durationHours: form.durationHours,
          scheduledAt: new Date(form.scheduledAt).toISOString(),
          meetLink: form.meetLink || undefined,
          location: form.location || undefined,
        },
      });
      if (data?.bookSession?.success) {
        setSuccess(data.bookSession);
        onBooked?.();
      }
    } catch (err) {
      // Show error inside modal instead of crashing the page
      setFormError(err.message.replace("GraphQL error: ", ""));
    }
  }

  if (success)
    return (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl p-8 w-full max-w-sm text-center">
          <p className="text-5xl mb-4">🎉</p>
          <h3 className="text-lg font-black text-[#1A1A2E] mb-2">
            Session booked!
          </h3>
          <p className="text-sm text-[#6B7280] mb-3">{success.message}</p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-700 font-medium mb-5">
            🔒 {success.creditsLocked} credit(s) locked until both confirm
          </div>
          <button onClick={onClose} className="btn-primary w-full text-sm">
            Done
          </button>
        </div>
      </div>
    );

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-[#E5E7EB]">
          <div>
            <h3 className="font-black text-[#1A1A2E]">Book session</h3>
            <p className="text-sm text-[#6B7280]">
              {skill.name} with {teacher.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-[#9CA3AF] hover:text-[#1A1A2E] text-2xl font-light"
          >
            ×
          </button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-4">
          <div className="bg-brand-light border border-brand-mid rounded-xl px-4 py-3 text-sm text-brand font-medium">
            🔒 <strong>{creditCost} credit(s)</strong> will be locked on booking
            — released only after both confirm
          </div>
          <div>
            <label className="block text-xs font-bold text-[#374151] mb-2">
              Duration
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[0.5, 1, 1.5, 2].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setForm({ ...form, durationHours: d })}
                  className={`py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${
                    form.durationHours === d
                      ? "bg-brand text-white border-brand border-b-4 border-b-brand-dark"
                      : "bg-white text-[#6B7280] border-[#E5E7EB] hover:border-brand"
                  }`}
                >
                  {d}h
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#374151] mb-2">
              Date & time
            </label>
            <input
              type="datetime-local"
              className="input-light"
              // min={minDate}
              value={form.scheduledAt}
              onChange={(e) =>
                setForm({ ...form, scheduledAt: e.target.value })
              }
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#374151] mb-2">
              Location
            </label>
            <input
              className="input-light"
              placeholder="Library Room 2 or Online"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#374151] mb-2">
              Meet link{" "}
              <span className="text-[#9CA3AF] font-normal">(optional)</span>
            </label>
            <input
              className="input-light"
              placeholder="https://meet.google.com/..."
              value={form.meetLink}
              onChange={(e) => setForm({ ...form, meetLink: e.target.value })}
            />
          </div>
          {formError && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">
              {formError}
            </div>
          )}
          <button
            type="submit"
            disabled={loading || !form.scheduledAt}
            className="btn-primary w-full text-sm"
          >
            {loading ? "Booking..." : `Book & lock ${creditCost} credit(s)`}
          </button>
        </form>
      </div>
    </div>
  );
}

function MatchCard({ match }) {
  const { user, canTeachYou, youCanTeachThem, matchScore } = match;
  const isPerfect = canTeachYou.length > 0 && youCanTeachThem.length > 0;
  const [booking, setBooking] = useState(null);
  const [toast, setToast] = useState("");

  function handleBooked() {
    setToast("Session booked! Check your sessions tab.");
    setTimeout(() => setToast(""), 3000);
  }

  return (
    <>
      {toast && (
        <div className="fixed top-4 right-4 bg-brand text-white px-5 py-3 rounded-2xl font-semibold text-sm z-50 shadow-lg border-b-4 border-brand-dark">
          {toast}
        </div>
      )}
      {booking && (
        <BookModal
          teacher={user}
          skill={booking}
          onClose={() => setBooking(null)}
          onBooked={handleBooked}
        />
      )}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-brand flex items-center justify-center text-white font-black text-base border-b-2 border-brand-dark">
              {user.name[0].toUpperCase()}
            </div>
            <div>
              <p className="font-black text-[#1A1A2E]">{user.name}</p>
              <p className="text-xs text-[#9CA3AF]">
                {user.department && `${user.department} · `}
                {user.totalSessionsTaught} sessions taught
                {user.rating > 0 && ` · ⭐ ${user.rating}`}
              </p>
            </div>
          </div>
          {isPerfect ? (
            <span className="badge-green">🎯 Perfect match</span>
          ) : (
            <span className="badge-amber">Partial match</span>
          )}
        </div>

        {canTeachYou.length > 0 && (
          <div className="mb-4">
            <p className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest mb-2">
              Can teach you
            </p>
            <div className="flex flex-wrap gap-2">
              {user.skillsOffered
                .filter((s) => canTeachYou.includes(s.name))
                .map((skill) => (
                  <button
                    key={skill.name}
                    onClick={() => setBooking(skill)}
                    className="chip-teach hover:bg-brand hover:text-white hover:border-brand transition-all cursor-pointer flex items-center gap-1"
                  >
                    {skill.name}
                    <span className="text-[10px] opacity-60">Book →</span>
                  </button>
                ))}
            </div>
          </div>
        )}

        {youCanTeachThem.length > 0 && (
          <div>
            <p className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest mb-2">
              Wants to learn from you
            </p>
            <div className="flex flex-wrap gap-2">
              {youCanTeachThem.map((s) => (
                <span key={s} className="chip-learn">
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {user.bio && (
          <p className="text-xs text-[#9CA3AF] mt-3 italic">{user.bio}</p>
        )}
      </div>
    </>
  );
}

export default function Matches() {
  const { loading: authLoading } = useAuth();
  const { data, loading } = useQuery(GET_MATCHES);
  const matches = data?.getMatches || [];
  const perfect = matches.filter(
    (m) => m.canTeachYou.length > 0 && m.youCanTeachThem.length > 0
  );
  const partial = matches.filter(
    (m) => !(m.canTeachYou.length > 0 && m.youCanTeachThem.length > 0)
  );

  if (authLoading) return null;

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-black text-[#1A1A2E]">Your Matches</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Students on your campus you can exchange skills with
          </p>
        </div>

        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card p-6 animate-pulse h-40" />
            ))}
          </div>
        )}

        {!loading && matches.length === 0 && (
          <div className="card p-10 text-center">
            <p className="text-4xl mb-3">🔍</p>
            <h3 className="font-black text-[#1A1A2E] mb-1">No matches yet</h3>
            <p className="text-sm text-[#6B7280]">
              Add more skills to your profile to find people to exchange with
            </p>
          </div>
        )}

        {perfect.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="font-black text-[#1A1A2E]">Perfect matches</h2>
              <span className="bg-green-100 text-green-700 text-xs font-black px-2 py-0.5 rounded-full">
                {perfect.length}
              </span>
            </div>
            <div className="space-y-4">
              {perfect.map((m) => (
                <MatchCard key={m.user.id} match={m} />
              ))}
            </div>
          </div>
        )}

        {partial.length > 0 && (
          <div>
            <h2 className="font-black text-[#1A1A2E] mb-4">Can teach you</h2>
            <div className="space-y-4">
              {partial.map((m) => (
                <MatchCard key={m.user.id} match={m} />
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
