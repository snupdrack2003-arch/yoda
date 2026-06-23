"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { supabase, type SupabaseUser } from "@/lib/supabase";
export type { SupabaseUser } from "@/lib/supabase";

export type UserRole = "admin" | "user";

export interface AuthUser {
  username: string;
  nombre: string;
  role: UserRole;
}

const AUTH_KEY = "yoda_auth";

// ── Helpers para llamar a Supabase desde el cliente ──────────────────────────

export async function dbGetAllUsers(): Promise<SupabaseUser[]> {
  const { data, error } = await supabase
    .from("yoda_users")
    .select("*")
    .order("id", { ascending: true });
  if (error) throw error;
  return (data ?? []) as SupabaseUser[];
}

export async function dbGetUser(username: string): Promise<SupabaseUser | null> {
  const { data, error } = await supabase
    .from("yoda_users")
    .select("*")
    .ilike("username", username)
    .single();
  if (error) return null;
  return data as SupabaseUser;
}

export async function dbCreateUser(user: Omit<SupabaseUser, "id" | "created_at">): Promise<void> {
  const { error } = await supabase.from("yoda_users").insert([user]);
  if (error) throw error;
}

export async function dbUpdateUser(
  username: string,
  changes: Partial<SupabaseUser>
): Promise<void> {
  const { error } = await supabase
    .from("yoda_users")
    .update(changes)
    .ilike("username", username);
  if (error) throw error;
}

export async function dbDeleteUser(username: string): Promise<void> {
  const { error } = await supabase
    .from("yoda_users")
    .delete()
    .ilike("username", username);
  if (error) throw error;
}

// ── Auth context ─────────────────────────────────────────────────────────────

interface AuthContextType {
  user: AuthUser | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  // Restore session from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AuthUser;
        setUser(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const login = useCallback(async (username: string, password: string): Promise<boolean> => {
    try {
      const { data, error } = await supabase
        .from("yoda_users")
        .select("*")
        .ilike("username", username)
        .eq("password", password)
        .eq("estado", "Activo")
        .single();

      if (error || !data) return false;

      const entry = data as SupabaseUser;
      const authUser: AuthUser = {
        username: entry.username,
        nombre: entry.nombre,
        role: entry.role,
      };
      setUser(authUser);
      localStorage.setItem(AUTH_KEY, JSON.stringify(authUser));
      return true;
    } catch {
      return false;
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: user !== null }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
