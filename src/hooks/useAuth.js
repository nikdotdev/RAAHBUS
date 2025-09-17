import { useCallback, useEffect, useMemo, useState } from "react";

const AUTH_KEY = "rb_admin_token";
const USER_KEY = "rb_admin_user";

export default function useAuth() {
  const [token, setToken] = useState(() => localStorage.getItem(AUTH_KEY));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (token) localStorage.setItem(AUTH_KEY, token);
    else localStorage.removeItem(AUTH_KEY);
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  }, [user]);

  const login = useCallback((email, tokenValue) => {
    setUser({ email });
    setToken(tokenValue);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
  }, []);

  const isAuthenticated = useMemo(() => Boolean(token), [token]);

  return { token, user, isAuthenticated, login, logout };
}
