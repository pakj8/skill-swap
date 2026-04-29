import { useState } from "react";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/router";
import Link from "next/link";
import { LOGIN } from "../../lib/queries";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [login, { loading }] = useMutation(LOGIN);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const { data } = await login({
        variables: {
          profileInput: { email: form.email, password: form.password },
        },
      });
      localStorage.setItem("ss_token", data.login.token);
      localStorage.setItem("ss_user", JSON.stringify(data.login.user));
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
      <div className="w-105 min-w-105 bg-brand min-h-screen p-12 flex flex-col justify-between">
        <div>
          <Link href="/home" className="flex items-center gap-3 mb-16">
            <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center border-b-4 border-[#E0E7FF]">
              <span className="text-brand font-black">S</span>
            </div>
            <span className="font-black text-lg text-white">SkillSwap</span>
          </Link>
          <h1 className="text-4xl font-black text-white leading-tight mb-4">
            Welcome
            <br />
            back! 👋
          </h1>
          <p className="text-[#A5B4FC] text-sm leading-relaxed mb-10">
            Your campus skill network is waiting. Sign in to see your matches
            and sessions.
          </p>
          <div className="space-y-4">
            {[
              {
                icon: "⚡",
                title: "Instant matching",
                sub: "Find your perfect skill swap",
              },
              {
                icon: "✦",
                title: "Credit economy",
                sub: "Teach 1hr → earn 1 credit",
              },
              {
                icon: "🔒",
                title: "University verified",
                sub: "Trusted campus-only network",
              },
            ].map((s) => (
              <div key={s.title} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#3730A3] rounded-xl flex items-center justify-center text-white text-lg border-b-2 border-[#2e27a0]">
                  {s.icon}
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
          <p className="text-xs text-[#818CF8] mb-1">Currently available at</p>
          <p className="text-sm font-bold text-white">Clark University · SPS</p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="w-full max-w-md">
          <h2 className="text-2xl font-black text-[#1A1A2E] mb-1">Sign in</h2>
          <p className="text-sm text-[#6B7280] mb-8">
            Use your university email to continue
          </p>

          {/* Tab switcher */}
          <div className="flex gap-1 bg-[#F3F4F6] border border-[#E5E7EB] rounded-xl p-1 mb-8">
            <div className="flex-1 py-2.5 text-center text-sm font-bold bg-white rounded-lg text-[#1A1A2E] shadow-sm">
              Sign in
            </div>
            <Link
              href="/signup"
              className="flex-1 py-2.5 text-center text-sm font-bold text-[#6B7280] hover:text-[#1A1A2E] transition-colors rounded-lg"
            >
              Create profile
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-[#374151] tracking-wide mb-2">
                University Email
              </label>
              <input
                type="email"
                placeholder="you@clark.edu"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="input-light"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#374151] tracking-wide mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="input-light"
                required
              />
              <div className="text-right mt-2">
                <span className="text-xs text-brand font-semibold cursor-pointer hover:underline">
                  Forgot password?
                </span>
              </div>
            </div>
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full text-sm"
            >
              {loading ? "Signing in..." : "Sign in to SkillSwap"}
            </button>
          </form>

          <p className="text-center text-sm text-[#6B7280] mt-6">
            New to SkillSwap?{" "}
            <Link
              href="/signup"
              className="text-brand font-bold hover:underline"
            >
              Create your profile
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
