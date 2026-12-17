"use client";

import { useActionState } from "react";
import { login } from "./actions";
import styles from "./LoginForm.module.css";

const initialState = { error: null, email: "" };

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form action={formAction} className={styles.form}>
      <h1 className={styles.title}>Acceso</h1>

      <label htmlFor="email" className={styles.label}>
        Correo
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.email}
        className={styles.input}
        required
      />

      <label htmlFor="password" className={styles.label}>
        Contraseña
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        className={styles.input}
        required
      />

      {state.error && (
        <p role="alert" className={styles.error}>
          {state.error}
        </p>
      )}

      <button type="submit" className="btn" disabled={pending}>
        {pending ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}