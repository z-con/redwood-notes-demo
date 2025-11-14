/**
 * Create Note Button
 * Simple client component for navigation
 */

"use client";

import styles from "./Button.module.css";

export const CreateNoteButton = () => {
  return (
    <a href="/new" className={styles.button}>
      <span className={styles.icon}>✏️</span>
      New Note
    </a>
  );
};

