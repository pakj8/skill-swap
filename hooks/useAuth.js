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
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToken(t);
      if (u) setUser(JSON.parse(u));
    } else if (redirect) {
      router.replace("/login");
    }
    setLoading(false);
  }, [redirect, router]);

  function logout() {
    localStorage.removeItem("ss_token");
    localStorage.removeItem("ss_user");
    router.push("/login");
  }

  function saveAuth(token, user) {
    localStorage.setItem("ss_token", token);
    localStorage.setItem("ss_user", JSON.stringify(user));
    setToken(token);
    setUser(user);
  }

  return { token, user, loading, logout, saveAuth };
}
