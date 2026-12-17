"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import { useModal } from "@/hooks/useModal";
import RegistroForm from "./RegistroForm";
import DeleteForm from "./DeleteForm";
import styles from "./RegistrosTable.module.css";

export default function RegistrosManager({ registros, canEdit }) {
  const formModal = useModal();
  const deleteModal = useModal();
  const [selected, setSelected] = useState(null);

  function openCreate() {
    setSelected(null);
    formModal.open();
  }

  function openEdit(registro) {
    setSelected(registro);
    formModal.open();
  }

  function openDelete(registro) {
    setSelected(registro);
    deleteModal.open();
  }

  return (
    <>
      <div className={styles.toolbar}>
        {/* <a> normal y no <Link>: es una descarga, no una página */}
        <a href="/panel/descargar" download className={styles.secondary}>
          Descargar CSV
        </a>
        {canEdit && (
          <button className="btn" onClick={openCreate}>
            Nuevo registro
          </button>
        )}
      </div>

      {registros.length === 0 ? (
        <p>Todavía no hay registros.</p>
      ) : (
        <div className={styles.wrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Título</th>
                <th>Descripción</th>
                <th>Fecha</th>
                {canEdit && <th>Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {registros.map((r) => (
                <tr key={r.id}>
                  <td>{r.titulo}</td>
                  <td>{r.descripcion}</td>
                  <td>{r.fecha}</td>
                  {canEdit && (
                    <td>
                      <div className={styles.rowActions}>
                        <button
                          className={styles.small}
                          onClick={() => openEdit(r)}
                        >
                          Editar
                        </button>
                        <button
                          className={`${styles.small} ${styles.smallDanger}`}
                          onClick={() => openDelete(r)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {canEdit && (
        <>
          <Modal
            isOpen={formModal.isOpen}
            onClose={formModal.close}
            title={selected ? "Editar registro" : "Nuevo registro"}
          >
            {formModal.isOpen && (
              <RegistroForm
                key={selected?.id ?? "nuevo"}
                registro={selected}
                onSuccess={formModal.close}
              />
            )}
          </Modal>

          <Modal
            isOpen={deleteModal.isOpen}
            onClose={deleteModal.close}
            title="Eliminar registro"
          >
            {deleteModal.isOpen && selected && (
              <DeleteForm
                registro={selected}
                onSuccess={deleteModal.close}
                onCancel={deleteModal.close}
              />
            )}
          </Modal>
        </>
      )}
    </>
  );
}