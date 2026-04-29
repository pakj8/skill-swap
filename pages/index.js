// pages/index.js
import { useEffect } from "react";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("skillswap_token");
    router.replace(token ? "/dashboard" : "/home");
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0A0F1E] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#22D07A] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}
