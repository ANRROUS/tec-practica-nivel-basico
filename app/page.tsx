import React from "react";
import BooksList from "@/components/BookList";
import styles from "@/styles/page.module.css";

export default function HomePage() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Prueba Técnica TEC</h1>
        <p className={styles.description}>
          Nivel Básico — Next.js 14 + TypeScript + Gutendex API
        </p>
      </header>
      <BooksList />
    </main>
  );
}
