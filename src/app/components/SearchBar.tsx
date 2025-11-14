/**
 * Search Bar Component
 * Client component with debounced search
 */

"use client";

import { useState, useEffect, useTransition } from "react";
import { searchNotes, Note } from "@/app/lib/notes";
import styles from "./SearchBar.module.css";

export const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Note[]>([]);
  const [isPending, startTransition] = useTransition();
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setShowResults(false);
      return;
    }

    const timeoutId = setTimeout(() => {
      startTransition(async () => {
        try {
          const searchResults = await searchNotes(query);
          setResults(searchResults);
          setShowResults(true);
        } catch (error) {
          console.error("Search error:", error);
          setResults([]);
          setShowResults(false);
        }
      });
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <div className={styles.container}>
      <div className={styles.searchBox}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query && setShowResults(true)}
          placeholder="Search notes..."
          className={styles.input}
        />
        {isPending && <span className={styles.loading}>Searching...</span>}
      </div>

      {showResults && results.length > 0 && (
        <div className={styles.results}>
          {results.map((note) => (
            <a
              key={note.id}
              href={`/note/${note.id}`}
              className={styles.resultItem}
              onClick={() => setShowResults(false)}
            >
              <div className={styles.resultTitle}>{note.title}</div>
              <div className={styles.resultPreview}>
                {note.content.slice(0, 100)}...
              </div>
            </a>
          ))}
        </div>
      )}

      {showResults && query && results.length === 0 && !isPending && (
        <div className={styles.results}>
          <div className={styles.noResults}>No notes found</div>
        </div>
      )}
    </div>
  );
};

