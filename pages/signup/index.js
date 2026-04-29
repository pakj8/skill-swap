import { useState } from "react";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/router";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useCreateProfile } from "@/graphql/datasource";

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
const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const DAY_S = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Label({ children }) {
  return (
    <label className="block text-xs font-bold text-[#374151] tracking-wide mb-2">
      {children}
    </label>
  );
}
function SectionLabel({ children }) {
  return (
    <div className="text-[10px] font-black text-brand tracking-widest uppercase border-b-2 border-[#E5E7EB] pb-2 mb-4 mt-6">
      {children}
    </div>
  );
}

export default function Signup() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    bio: "",
    year: "",
    department: "",
    avatarUrl: "",
    linkedinUrl: "",
  });
  const [skillsOffered, setSkillsOffered] = useState([]);
  const [skillsWanted, setSkillsWanted] = useState([]);
  const [days, setDays] = useState([]);
  const [preferredTime, setPreferredTime] = useState("evening");
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [
    createProfileHandler,
    { data, loading, error: createProfileError, refetch },
  ] = useCreateProfile();

  const progress = [
    !!(form.name && form.email && form.password),
    !!(form.year && form.department),
    !!(skillsOffered.length > 0 && skillsWanted.length > 0),
    days.length > 0,
  ];

  function toggleDay(d) {
    setDays((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!skillsOffered.length)
      return setError("Add at least one skill you can teach");
    if (!skillsWanted.length)
      return setError("Add at least one skill you want to learn");
    if (!days.length) return setError("Select at least one available day");
    try {
      const profileInput = {
        ...form,
        skillsOffered: skillsOffered,
        skillsWanted: skillsWanted,
        universityDomain: form.email.split("@")[1] || "",
        isVerified: false,
        credits: 0,
        weeklyCreditsEarned: 0,
        rating: 0,
        totalRatings: 0,
        totalSessionsTaught: 0,
        totalSessionsLearned: 0,
        onboardingCompleted: true,
        onboardingStep: 4,
      };
      const response = await createProfileHandler(profileInput);

      localStorage.setItem("ss_token", response?.data.createProfile.token);
      localStorage.setItem(
        "ss_user",
        JSON.stringify(response?.data.createProfile.user)
      );
      router.push("/dashboard");
    } catch (err) {
      setError(err.message.replace("GraphQL error: ", ""));
    }
  }

  return (
    <div
      className="min-h-screen bg-[#F7F7FF] flex"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      {/* Left panel */}
      <div className="w-95 min-w-95 bg-brand min-h-screen p-12 flex flex-col justify-between">
        <div>
          <Link href="/home" className="flex items-center gap-3 mb-14">
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center border-b-4 border-[#E0E7FF]">
              <span className="text-brand font-black">S</span>
            </div>
            <span className="font-black text-lg text-white">SkillSwap</span>
          </Link>
          <h1 className="text-3xl font-black text-white leading-tight mb-3">
            Your knowledge
            <br />
            is your <span className="text-[#FDE68A]">currency.</span>
          </h1>
          <p className="text-[#A5B4FC] text-sm leading-relaxed mb-10">
            Set up in 2 minutes. We&apos;ll find your perfect skill match on
            campus.
          </p>
          <div className="space-y-5">
            {[
              { n: "01", title: "Basic info", sub: "Name, email, department" },
              {
                n: "02",
                title: "Your skills",
                sub: "What you teach + want to learn",
              },
              {
                n: "03",
                title: "Availability",
                sub: "Days and preferred time",
              },
            ].map((s) => (
              <div key={s.n} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#3730A3] rounded-xl flex items-center justify-center text-xs font-black text-[#A5B4FC] border-b-2 border-[#2e27a0]">
                  {s.n}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{s.title}</p>
                  <p className="text-xs text-[#818CF8]">{s.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="p-4 bg-[#3730A3] rounded-2xl">
          <p className="text-xs text-[#818CF8] mb-1">You start with</p>
          <p className="text-sm font-bold text-white">
            0 credits — teach first to earn
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 p-12 overflow-y-auto">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-2xl font-black text-[#1A1A2E]">
              Create your profile
            </h2>
            <Link
              href="/login"
              className="text-xs text-[#6B7280] hover:text-[#1A1A2E]"
            >
              Already a member?{" "}
              <span className="text-brand font-bold">Sign in</span>
            </Link>
          </div>
          <p className="text-sm text-[#6B7280] mb-6">
            Join the Clark University skill network
          </p>

          {/* Progress */}
          <div className="flex gap-2 mb-8">
            {progress.map((done, i) => (
              <div
                key={i}
                className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${
                  done ? "bg-brand" : "bg-[#E5E7EB]"
                }`}
              />
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <SectionLabel>Account</SectionLabel>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Full name</Label>
                <input
                  className="input-light"
                  placeholder="Prakash Jha"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>University email</Label>
                <input
                  type="email"
                  className="input-light"
                  placeholder="you@clark.edu"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="mt-4">
              <Label>Password</Label>
              <input
                type="password"
                className="input-light"
                placeholder="At least 8 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                minLength={8}
                required
              />
            </div>

            <SectionLabel>Academic info</SectionLabel>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Year of study</Label>
                <select
                  className="input-light appearance-none cursor-pointer"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  required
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
                <Label>Department</Label>
                <input
                  className="input-light"
                  placeholder="Computer Science"
                  value={form.department}
                  onChange={(e) =>
                    setForm({ ...form, department: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div className="mt-4">
              <Label>
                Bio{" "}
                <span className="text-[#9CA3AF] font-normal">
                  (optional · max 200 chars)
                </span>
              </Label>
              <input
                className="input-light"
                placeholder="Tell others what you're about..."
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                maxLength={200}
              />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <Label>
                  Avatar URL{" "}
                  <span className="text-[#9CA3AF] font-normal">(optional)</span>
                </Label>
                <input
                  className="input-light"
                  placeholder="https://..."
                  value={form.avatarUrl}
                  onChange={(e) =>
                    setForm({ ...form, avatarUrl: e.target.value })
                  }
                />
              </div>
              <div>
                <Label>
                  LinkedIn{" "}
                  <span className="text-[#9CA3AF] font-normal">(optional)</span>
                </Label>
                <input
                  className="input-light"
                  placeholder="linkedin.com/in/..."
                  value={form.linkedinUrl}
                  onChange={(e) =>
                    setForm({ ...form, linkedinUrl: e.target.value })
                  }
                />
              </div>
            </div>

            <SectionLabel>Skills you can teach</SectionLabel>
            <p className="text-xs text-[#6B7280] mb-3">
              Search or type your own and press Enter
            </p>
            <SkillSelect
              value={skillsOffered}
              onChange={setSkillsOffered}
              placeholder="e.g. DSA, React, Guitar..."
            />
            {skillsOffered.length > 0 && (
              <p className="text-xs text-brand font-semibold mt-2">
                ✓ {skillsOffered.length} skill
                {skillsOffered.length > 1 ? "s" : ""} added
              </p>
            )}

            <SectionLabel>Skills you want to learn</SectionLabel>
            <p className="text-xs text-[#6B7280] mb-3">
              Search or type any skill you want to learn
            </p>
            <SkillSelect
              value={skillsWanted}
              onChange={setSkillsWanted}
              placeholder="e.g. Figma, Spanish, Piano..."
            />
            {skillsWanted.length > 0 && (
              <p className="text-xs text-brand font-semibold mt-2">
                ✓ {skillsWanted.length} skill
                {skillsWanted.length > 1 ? "s" : ""} added
              </p>
            )}

            <SectionLabel>Availability</SectionLabel>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <Label>Preferred time</Label>
                <select
                  className="input-light appearance-none cursor-pointer"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                >
                  <option value="morning">Morning</option>
                  <option value="afternoon">Afternoon</option>
                  <option value="evening">Evening</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>
              <div>
                <Label>Session mode</Label>
                <select
                  className="input-light appearance-none cursor-pointer"
                  value={onlineOnly ? "true" : "false"}
                  onChange={(e) => setOnlineOnly(e.target.value === "true")}
                >
                  <option value="false">In-person + Online</option>
                  <option value="true">Online only</option>
                </select>
              </div>
            </div>
            <Label>Available days</Label>
            <div className="flex gap-2 flex-wrap">
              {DAYS.map((d, i) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => toggleDay(d)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                    days.includes(d)
                      ? "bg-brand-light border-brand text-brand"
                      : "bg-white border-[#E5E7EB] text-[#6B7280] hover:border-[#9CA3AF]"
                  }`}
                >
                  {DAY_S[i]}
                </button>
              ))}
            </div>

            {error && (
              <div className="mt-6 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-8"
            >
              {loading
                ? "Creating your profile..."
                : "Create profile & join SkillSwap"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
