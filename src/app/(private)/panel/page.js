import { Suspense } from "react";
import UserInfo from "./UserInfo";
import RegistrosTable from "./RegistrosTable";
import styles from "./page.module.css";

export default function PanelPage() {
  return (
    <>
      <h1>Panel privado</h1>
      <Suspense fallback={<p>Cargando sesión...</p>}>
        <UserInfo />
      </Suspense>

      <h2 className={styles.sectionTitle}>Registros</h2>
      <Suspense fallback={<p>Cargando datos...</p>}>
        <RegistrosTable />
      </Suspense>
    </>
  );
}