import Link from "next/link";
import { useRouter } from "next/router";
import { useQuery } from "@apollo/client";
import { GET_ME } from "../../lib/queries";
import { useAuth } from "../../hooks/useAuth";
import clsx from "clsx";

const NAV = [
  { href: "/dashboard", icon: "🏠", label: "Home" },
  { href: "/matches", icon: "⚡", label: "Matches" },
  { href: "/sessions", icon: "📅", label: "Sessions" },
  { href: "/profile", icon: "👤", label: "Profile" },
  { href: "/credits", icon: "✦", label: "Credits" },
];

export default function AppShell({ children }) {
  const router = useRouter();
  const { logout } = useAuth();
  const { data } = useQuery(GET_ME);
  const user = data?.me;

  return (
    <div className="min-h-screen bg-[#F7F7FF] flex">
      {/* Sidebar */}
      <aside className="w-60 min-h-screen bg-white border-r-2 border-[#E5E7EB] flex flex-col fixed left-0 top-0 bottom-0 z-20">
        {/* Logo */}
        <div className="p-6 border-b-2 border-[#E5E7EB]">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand rounded-xl flex items-center justify-center border-b-4 border-brand-dark">
              <span className="text-white font-black text-base">S</span>
            </div>
            <span className="font-black text-lg text-[#1A1A2E]">SkillSwap</span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {NAV.map((item) => {
            const active = router.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all",
                  active
                    ? "bg-brand text-white border-b-2 border-brand-dark"
                    : "text-[#6B7280] hover:bg-[#F7F7FF] hover:text-[#1A1A2E]"
                )}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User info + logout */}
        <div className="p-4 border-t-2 border-[#E5E7EB]">
          {user && (
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-brand flex items-center justify-center text-white font-bold text-sm shrink-0">
                {user.name?.[0]?.toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#1A1A2E] truncate">
                  {user.name}
                </p>
                <p className="text-xs text-[#6B7280] truncate">{user.email}</p>
              </div>
            </div>
          )}
          {/* Credits badge */}
          {user && (
            <div className="flex items-center justify-between bg-brand-light border border-brand-mid rounded-xl px-3 py-2 mb-3">
              <span className="text-xs font-bold text-brand">✦ Credits</span>
              <span className="text-sm font-black text-brand">
                {user.credits ?? 0}
              </span>
            </div>
          )}
          <button
            onClick={logout}
            className="w-full text-xs font-semibold text-[#9CA3AF] hover:text-[#1A1A2E] py-1 transition-colors"
          >
            Sign out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-60 flex-1 min-h-screen">{children}</main>
    </div>
  );
}
