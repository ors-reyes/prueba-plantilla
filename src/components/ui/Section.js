import Reveal from "./Reveal";
import styles from "./Section.module.css";

export default function Section({ id, title, subtitle, alt = false, children }) {
  return (
    <section id={id} className={`${styles.section} ${alt ? styles.alt : ""}`}>
      <div className="container">
        {title && (
          <Reveal className={styles.header}>
            <h2 className={styles.title}>{title}</h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}