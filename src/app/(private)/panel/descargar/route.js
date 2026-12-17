import { createClient } from "@/lib/supabase/server";
import { getUserRole } from "@/lib/auth";

// Escapa una celda para CSV y neutraliza las "fórmulas" de Excel.
// Si un texto empieza con = + - @ Excel podría ejecutarlo como fórmula
// al abrir el archivo (inyección CSV), así que le anteponemos un apóstrofo.
function csvCell(value) {
  let text = value == null ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET() {
  const { user } = await getUserRole();
  if (!user) {
    return new Response("No autorizado", { status: 401 });
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("registros")
    .select("id, titulo, descripcion, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return new Response("No se pudieron obtener los datos", { status: 500 });
  }

  const header = ["id", "titulo", "descripcion", "creado"];
  const lines = data.map((r) =>
    [r.id, r.titulo, r.descripcion, r.created_at].map(csvCell).join(",")
  );

  // \uFEFF (BOM) hace que Excel reconozca bien los acentos y la ñ
  const csv = "\uFEFF" + [header.map(csvCell).join(","), ...lines].join("\r\n");

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="registros.csv"',
      "Cache-Control": "no-store",
    },
  });
}