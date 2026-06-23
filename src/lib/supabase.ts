import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface SupabaseUser {
  id?: number;
  username: string;
  password: string;
  nombre: string;
  email: string;
  role: "admin" | "user";
  estado: "Activo" | "Inactivo" | "Suspendido";
  creditos: number;
  created_at?: string;
}
