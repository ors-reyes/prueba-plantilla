"use client";

import { useActionState, useEffect } from "react";
import { deleteRegistro } from "./actions";
import styles from "./RegistrosTable.module.css";

const initialState = { ok: false, error: null };

export default function DeleteForm({ registro, onSuccess, onCancel }) {
  const [state, formAction, pending] = useActionState(deleteRegistro, initialState);

  useEffect(() => {
    if (state.ok) onSuccess();
  }, [state.ok, onSuccess]);

  return (
    <form action={formAction} className={styles.form}>
      <input type="hidden" name="id" value={registro.id} />
      <p>
        ¿Seguro que quieres eliminar <strong>{registro.titulo}</strong>? Esta
        acción no se puede deshacer.
      </p>

      {state.error && (
        <p role="alert" className={styles.error}>{state.error}</p>
      )}

      <div className={styles.formActions}>
        <button type="button" className={styles.secondary} onClick={onCancel}>
          Cancelar
        </button>
        <button type="submit" className={styles.danger} disabled={pending}>
          {pending ? "Eliminando..." : "Eliminar"}
        </button>
      </div>
    </form>
  );
}