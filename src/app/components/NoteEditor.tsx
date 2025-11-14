/**
 * Note Editor Component
 * 
 * Client Component demonstrating:
 * - Form handling with React hooks
 * - Server function calls from the client
 * - Optimistic updates
 * - Client-side state management
 */

"use client";

import { useState, useTransition } from "react";
import { Note, createNote, updateNote } from "@/app/lib/notes";
import styles from "./NoteEditor.module.css";

interface NoteEditorProps {
  note?: Note;
}

export const NoteEditor = ({ note }: NoteEditorProps) => {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [tags, setTags] = useState(note?.tags.join(", ") || "");
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const isEditing = !!note;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    if (!content.trim()) {
      setError("Content is required");
      return;
    }

    // Use React's startTransition for better UX
    startTransition(async () => {
      try {
        const tagsArray = tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean);

        if (isEditing) {
          // Update existing note
          await updateNote(note.id, {
            title,
            content,
            tags: tagsArray,
          });
          setSuccessMessage("Note updated successfully!");
        } else {
          // Create new note
          const newNote = await createNote({
            title,
            content,
            tags: tagsArray,
          });
          // Redirect to the new note
          window.location.href = `/note/${newNote.id}`;
        }
      } catch (err) {
        setError("Failed to save note. Please try again.");
        console.error(err);
      }
    });
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="title" className={styles.label}>
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title..."
            className={styles.input}
            disabled={isPending}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="tags" className={styles.label}>
            Tags <span className={styles.hint}>(comma-separated)</span>
          </label>
          <input
            id="tags"
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="tutorial, react, server-components..."
            className={styles.input}
            disabled={isPending}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="content" className={styles.label}>
            Content <span className={styles.hint}>(Markdown supported)</span>
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note... (Markdown syntax is supported)"
            className={styles.textarea}
            rows={20}
            disabled={isPending}
          />
        </div>

        {error && <div className={styles.error}>{error}</div>}
        {successMessage && (
          <div className={styles.success}>{successMessage}</div>
        )}

        <div className={styles.actions}>
          {isEditing && (
            <a href="/" className={styles.backLink}>
              ← Back to Notes
            </a>
          )}
          <button
            type="submit"
            disabled={isPending}
            className={styles.submitButton}
          >
            {isPending
              ? "Saving..."
              : isEditing
              ? "Update Note"
              : "Create Note"}
          </button>
        </div>
      </form>

      {isEditing && (
        <div className={styles.metadata}>
          <p className={styles.metadataItem}>
            <strong>Created:</strong>{" "}
            {new Date(note.createdAt).toLocaleString()}
          </p>
          <p className={styles.metadataItem}>
            <strong>Last updated:</strong>{" "}
            {new Date(note.updatedAt).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
};

