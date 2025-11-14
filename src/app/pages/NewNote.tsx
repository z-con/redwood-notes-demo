/**
 * New Note Creation Page
 * Server Component for creating new notes
 */

import { NoteEditor } from "@/app/components/NoteEditor";
import { BackButton } from "@/app/components/BackButton";
import styles from "./NoteView.module.css";

export const NewNote = () => {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <BackButton />
      </header>

      <main className={styles.main}>
        <NoteEditor />
      </main>
    </div>
  );
};

