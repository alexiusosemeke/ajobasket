import { useCallback, useEffect, useMemo, useState } from "react";
import authService from "../services/authService.js";
import { AuthContext } from "./authContext.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    setLoading(true);
    try {
      const currentUser = await authService.getCurrentUser();
      setUser(currentUser);
      return currentUser;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    authService
      .getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (credentials, password) => {
    const email = typeof credentials === "string" ? credentials : credentials?.email;
    const loginPassword =
      typeof credentials === "string" ? password : credentials?.password;
    const result = await authService.signIn(email, loginPassword);
    if (result?.meta?.is_authenticated) {
      setUser(await authService.getCurrentUser());
    }
    return result;
  }, []);

  const register = useCallback(async (userData) => {
    const result = await authService.signUp(userData);
    if (result?.meta?.is_authenticated) {
      setUser(await authService.getCurrentUser());
    }
    return result;
  }, []);

  const logout = useCallback(async () => {
    const result = await authService.signOut();
    setUser(null);
    return result;
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, register, logout, refreshUser, setUser }),
    [user, loading, login, register, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
