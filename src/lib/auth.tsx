"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

export type UserRole = "admin" | "user";

export interface AuthUser {
  username: string;
  nombre: string;
  role: UserRole;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const HARDCODED_USERS: Record<string, { password: string; nombre: string; role: UserRole }> = {
  admin: { password: "admin", nombre: "Administrador", role: "admin" },
  user: { password: "user", nombre: "Usuario", role: "user" },
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  // Restore session from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("yoda_auth");
      if (stored) {
        const parsed = JSON.parse(stored) as AuthUser;
        setUser(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const login = useCallback((username: string, password: string): boolean => {
    const entry = HARDCODED_USERS[username];
    if (entry && entry.password === password) {
      const authUser: AuthUser = {
        username,
        nombre: entry.nombre,
        role: entry.role,
      };
      setUser(authUser);
      localStorage.setItem("yoda_auth", JSON.stringify(authUser));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("yoda_auth");
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: user !== null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
