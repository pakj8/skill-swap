import { useQuery, useMutation } from "@apollo/client";
import { useState, useEffect } from "react";
import AppShell from "../../components/layout/AppShell";
import { GET_ME, UPDATE_PROFILE } from "../../lib/queries";
import { useAuth } from "../../hooks/useAuth";
import dynamic from "next/dynamic";
import StarRating from "../../components/ui/StarRating";

const SkillSelect = dynamic(() => import("../../components/ui/SkillSelect"), {
  ssr: false,
  loading: () => <div className="h-12 bg-[#F3F4F6] rounded-xl animate-pulse" />,
});

const YEARS = [
  { label: "1st Year", value: "First_Year" },
  { label: "2nd Year", value: "Second_Year" },
  { label: "3rd Year", value: "Third_Year" },
  { label: "4th Year", value: "Fourth_Year" },
  { label: "Masters", value: "Masters" },
  { label: "PhD", value: "PhD" },
  { label: "Other", value: "Other" },
];

const YEAR_MAP = {
  "1st Year": "First_Year",
  "2nd Year": "Second_Year",
  "3rd Year": "Third_Year",
  "4th Year": "Fourth_Year",
  Masters: "Masters",
  PhD: "PhD",
  Other: "Other",
};

const YEAR_DISPLAY = Object.fromEntries(
  Object.entries(YEAR_MAP).map(([k, v]) => [v, k])
);

function SectionLabel({ children }) {
  return (
    <div className="text-[10px] font-black text-brand tracking-widest uppercase border-b-2 border-[#E5E7EB] pb-2 mb-4 mt-6">
      {children}
    </div>
  );
}

export default function Profile() {
  const { loading: authLoading } = useAuth();
  const { data, loading: meLoading } = useQuery(GET_ME);
  const me = data?.me;
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({});
  const [skillsOffered, setSkillsOffered] = useState([]);
  const [skillsWanted, setSkillsWanted] = useState([]);
  const [updateProfile, { loading: saving }] = useMutation(UPDATE_PROFILE, {
    refetchQueries: [{ query: GET_ME }],
  });

  useEffect(() => {
    if (me) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        name: me.name || "",
        bio: me.bio || "",
        year: me.year || "",
        department: me.department || "",
        avatarUrl: me.avatarUrl || "",
        linkedinUrl: me.linkedinUrl || "",
      });
      setSkillsOffered(me.skillsOffered || []);
      setSkillsWanted(me.skillsWanted || []);
    }
  }, [me]);

  async function save() {
    await updateProfile({
      variables: {
        profileInput: {
          ...form,
          skillsOffered,
          skillsWanted,
        },
      },
    });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  if (authLoading || meLoading)
    return (
      <AppShell>
        <div className="flex items-center justify-center h-64">
          <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin" />
        </div>
      </AppShell>
    );

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto px-6 py-10">
        {saved && (
          <div className="fixed top-4 right-4 bg-brand text-white px-5 py-3 rounded-2xl font-semibold text-sm z-50 shadow-lg border-b-4 border-brand-dark">
            ✓ Profile saved!
          </div>
        )}

        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-brand flex items-center justify-center text-white font-black text-2xl border-b-4 border-brand-dark">
              {me?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-black text-[#1A1A2E]">{me?.name}</h1>
              <p className="text-sm text-[#6B7280]">{me?.email}</p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">
                {me?.universityDomain}
              </p>
            </div>
          </div>
          <button
            onClick={() => setEditing(!editing)}
            className={editing ? "btn-ghost text-sm" : "btn-primary text-sm"}
          >
            {editing ? "Cancel" : "Edit profile"}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mb-8">
          {[
            { label: "Credits", value: me?.credits ?? 0 },
            { label: "Taught", value: me?.totalSessionsTaught ?? 0 },
            { label: "Learned", value: me?.totalSessionsLearned ?? 0 },
            { label: "Rating", value: me?.totalRatings ? me.rating : "—" },
          ].map((s) => (
            <div key={s.label} className="card p-4 text-center">
              <p className="text-xl font-black text-[#1A1A2E]">{s.value}</p>
              <p className="text-xs text-[#9CA3AF] font-medium mt-0.5">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {!editing ? (
          /* View mode */
          <div className="space-y-6">
            {me?.bio && (
              <div className="card p-5">
                <p className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest mb-2">
                  About
                </p>
                <p className="text-sm text-[#1A1A2E] leading-relaxed">
                  {me.bio}
                </p>
              </div>
            )}

            <div className="card p-5">
              <p className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest mb-3">
                Academic info
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-[#9CA3AF]">Year: </span>
                  <span className="font-semibold">
                    {YEAR_DISPLAY[me?.year] || me?.year || "—"}
                  </span>
                </div>
                <div>
                  <span className="text-[#9CA3AF]">Department: </span>
                  <span className="font-semibold">{me?.department || "—"}</span>
                </div>
              </div>
            </div>

            <div className="card p-5">
              <p className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest mb-3">
                Skills I can teach
              </p>
              {me?.skillsOffered?.length ? (
                <div className="flex flex-wrap gap-2">
                  {me.skillsOffered.map((s) => (
                    <span key={s.name} className="chip-teach">
                      {s.name}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#9CA3AF]">No skills added yet</p>
              )}
            </div>

            <div className="card p-5">
              <p className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest mb-3">
                Skills I want to learn
              </p>
              {me?.skillsWanted?.length ? (
                <div className="flex flex-wrap gap-2">
                  {me.skillsWanted.map((s) => (
                    <span key={s.name} className="chip-learn">
                      {s.name}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#9CA3AF]">No skills added yet</p>
              )}
            </div>

            {me?.linkedinUrl && (
              <div className="card p-5">
                <p className="text-[10px] font-black text-[#9CA3AF] uppercase tracking-widest mb-3">
                  Links
                </p>
                {me.linkedinUrl && (
                  <a
                    href={me.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-brand font-semibold hover:underline"
                  >
                    {me.linkedinUrl}
                  </a>
                )}
              </div>
            )}
          </div>
        ) : (
          /* Edit mode */
          <div>
            <SectionLabel>Basic info</SectionLabel>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#374151] mb-2">
                  Full name
                </label>
                <input
                  className="input-light"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#374151] mb-2">
                  Bio{" "}
                  <span className="text-[#9CA3AF] font-normal">
                    (max 200 chars)
                  </span>
                </label>
                <textarea
                  className="input-light resize-none"
                  rows={3}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  maxLength={200}
                  placeholder="Tell others what you're about..."
                />
              </div>
            </div>

            <SectionLabel>Academic info</SectionLabel>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#374151] mb-2">
                  Year
                </label>
                <select
                  className="input-light appearance-none"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                >
                  <option value="">Select year</option>
                  {YEARS.map((y) => (
                    <option key={y.value} value={y.value}>
                      {y.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#374151] mb-2">
                  Department
                </label>
                <input
                  className="input-light"
                  value={form.department}
                  onChange={(e) =>
                    setForm({ ...form, department: e.target.value })
                  }
                  placeholder="Computer Science"
                />
              </div>
            </div>

            <SectionLabel>Skills you can teach</SectionLabel>
            <SkillSelect
              value={skillsOffered}
              onChange={setSkillsOffered}
              placeholder="Search or add skills..."
            />

            <SectionLabel>Skills you want to learn</SectionLabel>
            <SkillSelect
              value={skillsWanted}
              onChange={setSkillsWanted}
              placeholder="Search or add skills..."
            />

            <SectionLabel>Links</SectionLabel>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#374151] mb-2">
                  Avatar URL
                </label>
                <input
                  className="input-light"
                  value={form.avatarUrl}
                  onChange={(e) =>
                    setForm({ ...form, avatarUrl: e.target.value })
                  }
                  placeholder="https://..."
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#374151] mb-2">
                  LinkedIn
                </label>
                <input
                  className="input-light"
                  value={form.linkedinUrl}
                  onChange={(e) =>
                    setForm({ ...form, linkedinUrl: e.target.value })
                  }
                  placeholder="linkedin.com/in/..."
                />
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={save}
                disabled={saving}
                className="btn-primary flex-1"
              >
                {saving ? "Saving..." : "Save changes"}
              </button>
              <button
                onClick={() => setEditing(false)}
                className="btn-ghost flex-1"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
