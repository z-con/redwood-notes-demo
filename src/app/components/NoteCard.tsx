/**
 * Note Card Component
 * 
 * Server Component for displaying note cards
 * No client-side JavaScript needed - just links and styling
 */

import { Note } from "@/app/lib/notes";
import styles from "./NoteCard.module.css";

interface NoteCardProps {
  note: Note;
}

export const NoteCard = ({ note }: NoteCardProps) => {
  const preview = note.content.slice(0, 150);
  const formattedDate = new Date(note.updatedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <a href={`/note/${note.id}`} className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.title}>{note.title}</h2>
        <span className={styles.date}>{formattedDate}</span>
      </div>
      <p className={styles.preview}>{preview}...</p>
      {note.tags.length > 0 && (
        <div className={styles.tags}>
          {note.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      )}
    </a>
  );
};

