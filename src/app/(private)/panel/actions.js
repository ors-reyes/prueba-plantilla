"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getUserRole, isAdmin } from "@/lib/auth";

const NO_PERMISSION = "No tienes permiso para realizar esta acción.";

async function requireAdmin() {
  const { user, role } = await getUserRole();
  return user && isAdmin(role);
}

function parseFields(formData) {
  const titulo = String(formData.get("titulo") ?? "").trim();
  const descripcion = String(formData.get("descripcion") ?? "").trim();

  if (!titulo) return { error: "El título es obligatorio." };
  if (titulo.length > 120) return { error: "El título es demasiado largo (máximo 120)." };
  if (descripcion.length > 1000) return { error: "La descripción es demasiado larga (máximo 1000)." };

  return { values: { titulo, descripcion: descripcion || null } };
}

function parseId(formData) {
  const id = Number(formData.get("id"));
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function createRegistro(prevState, formData) {
  if (!(await requireAdmin())) return { ok: false, error: NO_PERMISSION };

  const { values, error: invalid } = parseFields(formData);
  if (invalid) return { ok: false, error: invalid };

  const supabase = await createClient();
  const { error } = await supabase.from("registros").insert(values);
  if (error) return { ok: false, error: "No se pudo guardar el registro." };

  revalidatePath("/panel");
  return { ok: true, error: null };
}

export async function updateRegistro(prevState, formData) {
  if (!(await requireAdmin())) return { ok: false, error: NO_PERMISSION };

  const id = parseId(formData);
  if (!id) return { ok: false, error: "Registro no válido." };

  const { values, error: invalid } = parseFields(formData);
  if (invalid) return { ok: false, error: invalid };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("registros")
    .update(values)
    .eq("id", id)
    .select("id");

  if (error || !data?.length) {
    return { ok: false, error: "No se pudo actualizar el registro." };
  }

  revalidatePath("/panel");
  return { ok: true, error: null };
}

export async function deleteRegistro(prevState, formData) {
  if (!(await requireAdmin())) return { ok: false, error: NO_PERMISSION };

  const id = parseId(formData);
  if (!id) return { ok: false, error: "Registro no válido." };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("registros")
    .delete()
    .eq("id", id)
    .select("id");

  if (error || !data?.length) {
    return { ok: false, error: "No se pudo eliminar el registro." };
  }

  revalidatePath("/panel");
  return { ok: true, error: null };
}