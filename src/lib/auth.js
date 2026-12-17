import { createClient } from "@/lib/supabase/server";

export async function getUserRole() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (!claims) return { user: null, role: null };

  return {
    user: { id: claims.sub, email: claims.email },
    // Si por algún motivo no tiene rol, se trata como el nivel más bajo
    role: claims.app_metadata?.role ?? "viewer",
  };
}

export function isAdmin(role) {
  return role === "admin";
}