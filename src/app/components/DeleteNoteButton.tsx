/**
 * Delete Note Button
 * Client component with server action
 */

"use client";

import { useState, useTransition } from "react";
import { deleteNote } from "@/app/lib/notes";
import styles from "./Button.module.css";

interface DeleteNoteButtonProps {
  noteId: string;
}

export const DeleteNoteButton = ({ noteId }: DeleteNoteButtonProps) => {
  const [isPending, startTransition] = useTransition();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = () => {
    startTransition(async () => {
      await deleteNote(noteId);
      window.location.href = "/";
    });
  };

  if (showConfirm) {
    return (
      <div className={styles.confirmGroup}>
        <button
          onClick={handleDelete}
          disabled={isPending}
          className={styles.buttonDanger}
        >
          {isPending ? "Deleting..." : "Confirm Delete"}
        </button>
        <button
          onClick={() => setShowConfirm(false)}
          disabled={isPending}
          className={styles.buttonSecondary}
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setShowConfirm(true)}
      className={styles.buttonDanger}
    >
      <span className={styles.icon}>🗑️</span>
      Delete
    </button>
  );
};
