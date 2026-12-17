import ThemeToggle from "@/components/ui/ThemeToggle";
import { logout } from "@/app/(auth)/acceso/actions";
import { siteConfig } from "@/config/site";
import styles from "./layout.module.css";


export const metadata = {
  title: "Panel",
  robots: { index: false, follow: false },
};

export default function PrivateLayout({ children }) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <strong>{siteConfig.privateTitle}</strong>
          <div className={styles.actions}>
            <ThemeToggle />
            <form action={logout}>
              <button type="submit" className={styles.logout}>
                Cerrar sesión
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="container">{children}</main>
    </div>
  );
}