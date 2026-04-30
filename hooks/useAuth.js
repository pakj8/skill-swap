import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export function useAuth(redirect = true) {
  const router = useRouter();
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = localStorage.getItem("ss_token");
    const u = localStorage.getItem("ss_user");

    if (t) {
      setToken(t);
      // ← safely parse — if it fails just ignore it
      if (u && u !== "undefined" && u !== "null") {
        try {
          setUser(JSON.parse(u));
        } catch {
          localStorage.removeItem("ss_user");
        }
      }
    } else if (redirect) {
      router.replace("/login");
    }
    setLoading(false);
  }, []);

  function logout() {
    localStorage.removeItem("ss_token");
    localStorage.removeItem("ss_user");
    router.push("/login");
  }

  function saveAuth(token, user) {
    localStorage.setItem("ss_token", token);
    // ← only store if user is a real object
    if (user) {
      localStorage.setItem("ss_user", JSON.stringify(user));
    }
    setToken(token);
    setUser(user);
  }

  return { token, user, loading, logout, saveAuth };
}
