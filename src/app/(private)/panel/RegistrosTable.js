import RealtimeRefresh from "@/components/RealtimeRefresh";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getUserRole, isAdmin } from "@/lib/auth";
import RegistrosManager from "./RegistrosManager";

export default async function RegistrosTable() {
  await connection();

  const { role } = await getUserRole();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("registros")
    .select("id, titulo, descripcion, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error al cargar registros:", error);
    return <p role="alert">No se pudieron cargar los datos.</p>;
  }

  // La fecha se formatea aquí, en el servidor, para evitar diferencias
  // de zona horaria entre servidor y navegador.
  const registros = data.map((r) => ({
    ...r,
    fecha: new Date(r.created_at).toLocaleDateString("es-PY", {
      timeZone: "America/Asuncion",
    }),
  }));

  return (
    <>
      <RealtimeRefresh table="registros" />
      <RegistrosManager registros={registros} canEdit={isAdmin(role)} />
    </>
  );
}