"use client";

import { useActionState, useEffect } from "react";
import { createRegistro, updateRegistro } from "./actions";
import styles from "./RegistrosTable.module.css";

const initialState = { ok: false, error: null };

export default function RegistroForm({ registro, onSuccess }) {
  const isEdit = Boolean(registro);
  const [state, formAction, pending] = useActionState(
    isEdit ? updateRegistro : createRegistro,
    initialState
  );

  useEffect(() => {
    if (state.ok) onSuccess();
  }, [state.ok, onSuccess]);

  return (
    <form action={formAction} className={styles.form}>
      {isEdit && <input type="hidden" name="id" value={registro.id} />}

      <label htmlFor="titulo" className={styles.label}>Título</label>
      <input
        id="titulo"
        name="titulo"
        defaultValue={registro?.titulo ?? ""}
        maxLength={120}
        className={styles.input}
        required
      />

      <label htmlFor="descripcion" className={styles.label}>Descripción</label>
      <textarea
        id="descripcion"
        name="descripcion"
        defaultValue={registro?.descripcion ?? ""}
        maxLength={1000}
        rows={4}
        className={styles.input}
      />

      {state.error && (
        <p role="alert" className={styles.error}>{state.error}</p>
      )}

      <button type="submit" className="btn" disabled={pending}>
        {pending ? "Guardando..." : "Guardar"}
      </button>
    </form>
  );
}