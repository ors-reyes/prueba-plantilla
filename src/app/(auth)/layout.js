import styles from "./layout.module.css";

export const metadata = {
  title: "Acceso",
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }) {
  return <main className={styles.main}>{children}</main>;
}