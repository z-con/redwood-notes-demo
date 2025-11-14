/**
 * Back Button
 * Simple navigation component
 */

"use client";

import styles from "./Button.module.css";

export const BackButton = () => {
  return (
    <a href="/" className={styles.buttonSecondary}>
      <span className={styles.icon}>←</span>
      Back to Notes
    </a>
  );
};

