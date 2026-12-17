"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import styles from "./Reveal.module.css";

export default function Reveal({ children, as: Tag = "div", className = "" }) {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${isVisible ? styles.visible : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}