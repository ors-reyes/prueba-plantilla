import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <h1 className={styles.title}>Bienvenido a mi sitio</h1>
        <p className={styles.subtitle}>
          Un sitio multi sección hecho con Next.js, CSS nativo y Supabase.
        </p>
        <Link href="/servicios" className="btn">
          Ver servicios
        </Link>
      </div>
    </section>
  );
}