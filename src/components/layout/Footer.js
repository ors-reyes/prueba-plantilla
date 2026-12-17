import { siteConfig } from "@/config/site";
import styles from "./Footer.module.css";

export default async function Footer() {
  "use cache";

  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>
          © {new Date().getFullYear()} {siteConfig.name}. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}