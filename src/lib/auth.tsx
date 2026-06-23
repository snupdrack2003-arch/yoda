"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

export type UserRole = "admin" | "user";

export interface AuthUser {
  username: string;
  nombre: string;
  role: UserRole;
}

export interface StoredUser {
  username: string;
  password: string;
  nombre: string;
  role: UserRole;
  email: string;
  creditos: number;
  estado: "Activo" | "Inactivo" | "Suspendido";
}

const DEFAULT_USERS: StoredUser[] = [
  {
    username: "admin",
    password: "admin",
    nombre: "Administrador",
    role: "admin",
    email: "admin@yoda.mx",
    creditos: 2500,
    estado: "Activo",
  },
  {
    username: "user",
    password: "user",
    nombre: "Usuario",
    role: "user",
    email: "user@yoda.mx",
    creditos: 0,
    estado: "Activo",
  },
];

const USERS_KEY = "yoda_users";
const AUTH_KEY = "yoda_auth";

export function getStoredUsers(): StoredUser[] {
  if (typeof window === "undefined") return DEFAULT_USERS;
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) {
      localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return DEFAULT_USERS;
  }
}

export function saveStoredUsers(users: StoredUser[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

interface AuthContextType {
  user: AuthUser | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    // Initialize users in localStorage if not present
    getStoredUsers();
    // Restore session
    try {
      const stored = localStorage.getItem(AUTH_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AuthUser;
        // Verify user still exists and is active
        const users = getStoredUsers();
        const found = users.find(
          (u) => u.username === parsed.username && u.estado === "Activo"
        );
        if (found) {
          setUser({ username: found.username, nombre: found.nombre, role: found.role });
        } else {
          localStorage.removeItem(AUTH_KEY);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const login = useCallback((username: string, password: string): boolean => {
    const users = getStoredUsers();
    const entry = users.find(
      (u) =>
        u.username.toLowerCase() === username.toLowerCase() &&
        u.password === password &&
        u.estado === "Activo"
    );
    if (entry) {
      const authUser: AuthUser = {
        username: entry.username,
        nombre: entry.nombre,
        role: entry.role,
      };
      setUser(authUser);
      localStorage.setItem(AUTH_KEY, JSON.stringify(authUser));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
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
