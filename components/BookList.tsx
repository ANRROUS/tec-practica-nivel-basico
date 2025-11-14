"use client";

import { JSX, useEffect, useState } from "react";
import styles from "./BookList.module.css";

// Interfaces TypeScript
export interface Author {
    name: string;
    birth_year?: number | null;
    death_year?: number | null;
}

export interface Book {
    id: number;
    title: string;
    authors: Author[];
}

interface GutendexResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Book[];
}

export default function BooksList(): JSX.Element {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchBooks() {
            try {
                const response = await fetch("https://gutendex.com/books/?page=1");

                if (!response.ok) {
                    throw new Error(`Error HTTP: ${response.status}`);
                }

                const data: GutendexResponse = await response.json();

                // Tomar los 10 primeros resultados
                const firstTen = data.results.slice(0, 10);
                setBooks(firstTen);
            } catch (err: unknown) {
                const message =
                    err instanceof Error ? err.message : "Error desconocido al obtener los libros";
                setError(message);
            } finally {
                setLoading(false);
            }
        }

        fetchBooks();
    }, []);

    // Estado de LOADING
    if (loading) {
        return (
            <div className={styles.container}>
                <div className={styles.loadingContainer}>
                    <p className={styles.loadingText}> Cargando libros desde Gutendex...</p>
                </div>
            </div>
        );
    }

    // Estado de ERROR
    if (error) {
        return (
            <div className={styles.container}>
                <div className={styles.errorContainer}>
                    <p className={styles.errorText}>❌ Error al cargar los libros</p>
                    <p style={{ marginTop: "0.5rem", fontSize: "0.9rem", color: "#666" }}>{error}</p>
                </div>
            </div>
        );
    }

    // Estado de SUCCESS
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>📚 Biblioteca Digital de Gutendex</h2>
                <p className={styles.subtitle}>Top 10 libros de dominio público</p>
            </div>

            {books.length === 0 ? (
                <p className={styles.emptyState}>No se encontraron libros disponibles.</p>
            ) : (
                <div className={styles.bookGrid}>
                    {books.map((book, index) => {
                        const firstAuthor =
                            book.authors && book.authors.length > 0
                                ? book.authors[0].name
                                : "Autor desconocido";
                        return (
                            <div key={book.id} className={styles.bookCard}>
                                <span className={styles.bookNumber}>#{index + 1}</span>
                                <h3 className={styles.bookTitle}>{book.title}</h3>
                                <p className={styles.bookAuthor}>{firstAuthor}</p>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
