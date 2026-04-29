import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/router";

const VIBES = [
  {
    emoji: "💻",
    title: "The CS student",
    desc: "Destroys any leetcode problem but opens Figma and has a full existential crisis.",
    from: "Teaches DSA",
    to: "Learns Figma",
  },
  {
    emoji: "🎸",
    title: "The musician",
    desc: "Playing guitar since age 12 but a pivot table makes them want to drop out.",
    from: "Teaches Guitar",
    to: "Learns Excel",
  },
  {
    emoji: "🌍",
    title: "The language person",
    desc: "Fluent in 3 languages but completely lost when someone says 'push to main'.",
    from: "Teaches Spanish",
    to: "Learns Git",
  },
  {
    emoji: "📸",
    title: "The creative",
    desc: "Instagram looks like a museum exhibit. Has never heard of a P&L statement.",
    from: "Teaches Photography",
    to: "Learns Finance",
  },
  {
    emoji: "🧮",
    title: "The math wizard",
    desc: "Does calculus for fun. Public speaking makes them want to evaporate.",
    from: "Teaches Stats",
    to: "Learns Speaking",
  },
  {
    emoji: "🏋️",
    title: "The gym person",
    desc: "6-day split memorized. Resume looks like it was written in Microsoft Word 2003.",
    from: "Teaches Fitness",
    to: "Learns Writing",
  },
];

const FUNNY = [
  {
    before:
      "Paid $200 for Udemy. Watched 3 videos. It's still open in a tab somewhere.",
    after: "Classmate taught the same thing in 1hr. For free.",
  },
  {
    before:
      "Great at Python but eats instant ramen every day because can't cook anything.",
    after: "Traded Python lessons for cooking sessions. Ate actual food.",
  },
  {
    before:
      "Needed DSA prep but couldn't afford $120/hr tutors on a student budget.",
    after: "Found a CS senior who needed design help. Both won.",
  },
  {
    before:
      "Been 'learning' Spanish on Duolingo for 3 years. Only knows how to say owl.",
    after:
      "Found native speaker who wanted React help. Conversational in 2 months.",
  },
];

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("ss_token");
    if (token) router.replace("/dashboard");
  }, [router]);

  return (
    <div
      className="min-h-screen bg-[#F7F7FF]"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      {/* Nav */}
      <nav className="bg-white border-b-2 border-[#E5E7EB] px-12 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-brand rounded-xl flex items-center justify-center border-b-4 border-brand-dark">
            <span className="text-white font-black">S</span>
          </div>
          <span className="font-black text-xl text-[#1A1A2E]">SkillSwap</span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-bold text-[#6B7280] hover:text-[#1A1A2E] transition-colors"
          >
            Sign in
          </Link>
          <Link href="/signup" className="btn-primary text-sm px-5 py-2.5">
            Get started free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-12 pt-20 pb-16 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 gap-12 items-center">
          <div>
            <div className="section-tag mb-6">🟢 Live at Clark University</div>
            <h1 className="text-6xl font-black leading-tight tracking-tight text-[#1A1A2E] mb-4">
              Trade Skills.
              <br />
              <span className="text-brand">Not Money.</span>
              <br />
              <span className="italic text-[#9CA3AF]">Seriously.</span>
            </h1>
            <p className="text-lg text-[#6B7280] leading-relaxed mb-8 font-medium">
              You know something someone else desperately needs. They know
              something you&apos;ve been Googling for months.{" "}
              <strong className="text-[#1A1A2E]">
                SkillSwap connects you both.
              </strong>{" "}
              No money. Just skills.
            </p>
            <div className="flex gap-3 mb-10">
              <Link href="/signup" className="btn-primary text-base px-8 py-4">
                Start swapping — free
              </Link>
              <Link href="/login" className="btn-ghost text-base px-6 py-4">
                Sign in
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex">
                {["#4F46E5", "#F59E0B", "#22C55E", "#EC4899", "#EF4444"].map(
                  (c, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white -ml-2 first:ml-0"
                      style={{ background: c }}
                    >
                      {["P", "S", "A", "M", "R"][i]}
                    </div>
                  )
                )}
              </div>
              <p className="text-sm text-[#6B7280] font-semibold">
                <strong className="text-[#1A1A2E]">Clark students</strong>{" "}
                already swapping this semester
              </p>
            </div>
          </div>

          {/* Live match card */}
          <div className="space-y-4">
            {[
              {
                name: "Prakash J.",
                dept: "CS Masters",
                color: "#4F46E5",
                teaches: ["DSA", "React", "Node.js"],
                wants: ["Figma", "Guitar"],
              },
              {
                name: "Sara M.",
                dept: "Design",
                color: "#EC4899",
                teaches: ["Figma", "UI Design"],
                wants: ["DSA", "React"],
              },
            ].map((u, i) => (
              <div key={i} className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm border-b-2"
                      style={{
                        background: u.color,
                        borderColor: u.color + "aa",
                      }}
                    >
                      {u.name[0]}
                    </div>
                    <div>
                      <p className="font-bold text-[#1A1A2E] text-sm">
                        {u.name}
                      </p>
                      <p className="text-xs text-[#9CA3AF]">
                        {u.dept} · clark.edu
                      </p>
                    </div>
                  </div>
                  <span className="badge-green">🎯 Perfect match</span>
                </div>
                <div className="mb-3">
                  <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-2">
                    Can teach
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {u.teaches.map((s) => (
                      <span key={s} className="chip-teach">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest mb-2">
                    Wants to learn
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {u.wants.map((s) => (
                      <span key={s} className="chip-learn">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <div className="card p-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#6B7280]">
                  1 hour each way
                </p>
                <p className="text-sm font-black text-[#1A1A2E]">
                  Both earn 1 credit ✓
                </p>
              </div>
              <span className="bg-brand text-white text-xs font-bold px-3 py-1.5 rounded-lg border-b-2 border-brand-dark">
                Zero $ needed
              </span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mt-16 pt-10 border-t-2 border-[#E5E7EB]">
          {[
            ["0$", "Cost to join"],
            ["1hr", "= 1 credit earned"],
            ["∞", "Skills you can swap"],
            ["clark.edu", "Verified network"],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <p className="text-3xl font-black text-[#1A1A2E]">{n}</p>
              <p className="text-sm text-[#6B7280] font-medium mt-1">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-brand border-y-2 border-brand-dark py-3 overflow-hidden">
        <div
          className="flex whitespace-nowrap"
          style={{ animation: "marquee 20s linear infinite" }}
        >
          {[...Array(2)].map((_, ri) => (
            <div key={ri} className="flex shrink-0">
              {[
                "DSA",
                "Figma",
                "Guitar",
                "Spanish",
                "React",
                "Photography",
                "Piano",
                "Machine Learning",
                "Finance",
                "Yoga",
                "Public Speaking",
                "Cooking",
                "UI Design",
                "Python",
                "French",
              ].map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-2 px-5 text-sm font-bold text-white"
                >
                  {s}{" "}
                  <span className="w-1.5 h-1.5 bg-[#818CF8] rounded-full"></span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>

      {/* How it works */}
      <section className="px-12 py-20 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="section-tag">How it works</div>
          <h2 className="text-4xl font-black text-[#1A1A2E] tracking-tight mt-2">
            Three steps. Zero dollars.
          </h2>
          <p className="text-[#6B7280] mt-3 text-base">
            We made it simple enough for your sleep-deprived pre-exam brain.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {[
            {
              n: "01",
              icon: "🎓",
              title: "Build your profile",
              desc: "List what you're surprisingly good at and what you've been Googling for months. 2 minutes max.",
            },
            {
              n: "02",
              icon: "⚡",
              title: "Get your match",
              desc: "We find students who want what you know and know what you want. 2-way matches first.",
            },
            {
              n: "03",
              icon: "🔄",
              title: "Swap and grow",
              desc: "Teach 1 hour → earn 1 credit. Spend credits learning from anyone on campus. Repeat.",
            },
          ].map((s) => (
            <div key={s.n} className="card p-7 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-brand rounded-t-2xl" />
              <p className="text-xs font-black text-brand tracking-widest mb-4">
                STEP {s.n}
              </p>
              <p className="text-3xl mb-4">{s.icon}</p>
              <h3 className="text-base font-black text-[#1A1A2E] mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Personas */}
      <section className="px-12 pb-20 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="section-tag">Who is this for</div>
          <h2 className="text-4xl font-black text-[#1A1A2E] tracking-tight mt-2">
            Everyone has something.
          </h2>
          <p className="text-[#6B7280] mt-3">
            I have nothing valuable — you&apos;re wrong and we can prove it.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {VIBES.map((v) => (
            <div
              key={v.title}
              className="card p-5 hover:border-brand-mid transition-colors"
            >
              <p className="text-3xl mb-3">{v.emoji}</p>
              <h3 className="text-sm font-black text-[#1A1A2E] mb-2">
                {v.title}
              </h3>
              <p className="text-xs text-[#6B7280] leading-relaxed mb-3">
                {v.desc}
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="chip-teach">{v.from}</span>
                <span className="text-[#D1D5DB] font-bold">→</span>
                <span className="chip-learn">{v.to}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Funny section */}
      <section className="px-12 pb-20 max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="section-tag">Real talk</div>
          <h2 className="text-4xl font-black text-[#1A1A2E] tracking-tight mt-2">
            Before and after SkillSwap.
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {FUNNY.map((f, i) => (
            <div key={i} className="card p-6">
              <p className="text-xs font-black text-[#D1D5DB] uppercase tracking-widest mb-2">
                Before SkillSwap
              </p>
              <p className="text-sm font-semibold text-[#1A1A2E] leading-relaxed mb-4">
                {f.before}
              </p>
              <div className="h-px bg-[#F3F4F6] mb-4" />
              <div className="flex items-start gap-2">
                <div className="w-5 h-5 bg-[#22C55E] rounded-md flex items-center justify-center text-white text-xs font-black shrink-0 mt-0.5">
                  ✓
                </div>
                <p className="text-xs font-bold text-[#15803D]">{f.after}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-12 pb-20 max-w-6xl mx-auto">
        <div className="bg-brand rounded-3xl border-b-4 border-brand-dark p-16 flex items-center justify-between gap-12">
          <div>
            <h2 className="text-4xl font-black text-white leading-tight tracking-tight mb-3">
              Your campus is full of teachers.
              <br />
              <span className="text-[#FDE68A]">
                You just haven&apos;t met them yet.
              </span>
            </h2>
            <p className="text-[#A5B4FC] text-base leading-relaxed">
              Join free. Set up in 2 minutes. Start learning something you
              actually care about.
            </p>
          </div>
          <div className="flex flex-col gap-3 shrink-0">
            <Link
              href="/signup"
              className="bg-white text-brand font-black text-sm px-8 py-4 rounded-xl border-b-4 border-[#E0E7FF] hover:bg-brand-light transition-all whitespace-nowrap"
            >
              Create my profile — free
            </Link>
            <Link
              href="/login"
              className="text-center text-white font-bold text-sm px-8 py-3 rounded-xl border-2 border-[#818CF8] hover:bg-[#3730A3] transition-all whitespace-nowrap"
            >
              Already a member? Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-[#E5E7EB] px-12 py-6 flex justify-between items-center max-w-6xl mx-auto">
        <p className="text-xs text-[#9CA3AF] font-medium">
          Built for Clark University · School of Professional Studies · 2026
        </p>
        <span className="text-sm font-black text-brand">SkillSwap</span>
      </footer>
    </div>
  );
}
