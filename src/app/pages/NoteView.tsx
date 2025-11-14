/**
 * Individual Note View Page
 * 
 * Another React Server Component demonstrating:
 * - Dynamic routing
 * - Server-side data fetching
 * - Type-safe parameters
 */

import { getNote } from "@/app/lib/notes";
import { NoteEditor } from "@/app/components/NoteEditor";
import { BackButton } from "@/app/components/BackButton";
import { DeleteNoteButton } from "@/app/components/DeleteNoteButton";
import styles from "./NoteView.module.css";

interface NoteViewProps {
  id?: string;
  params?: { id: string };
}

export const NoteView = async (props: NoteViewProps) => {
  const { id: propId, params } = props;
  const id = propId || params?.id;
  
  if (!id) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <div className={styles.notFoundIcon}>⚠️</div>
          <h1>Missing ID</h1>
          <p>No note ID was provided in the URL.</p>
          <BackButton />
        </div>
      </div>
    );
  }
  
  const note = await getNote(id);

  if (!note) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <div className={styles.notFoundIcon}>🔍</div>
          <h1>Note not found</h1>
          <p>The note you're looking for doesn't exist or has been deleted.</p>
          <BackButton />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <BackButton />
        <div className={styles.actions}>
          <DeleteNoteButton noteId={note.id} />
        </div>
      </header>

      <main className={styles.main}>
        <NoteEditor note={note} />
      </main>
    </div>
  );
};

