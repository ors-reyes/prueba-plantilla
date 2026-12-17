import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import styles from "./Features.module.css";

const features = [
  { title: "Rápido", text: "Next.js renderiza en el servidor para cargas veloces." },
  { title: "Seguro", text: "Autenticación y datos protegidos con Supabase." },
  { title: "Simple", text: "CSS nativo, sin dependencias de estilos extra." },
];

export default function Features() {
  return (
    <Section
      id="caracteristicas"
      title="Características"
      subtitle="Lo que hace especial a este proyecto."
      alt
    >
      <div className={styles.grid}>
        {features.map((feature) => (
          <Reveal key={feature.title} className={styles.card}>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
