/**
 * Notes List Page
 * 
 * This is a React Server Component - it renders on the server!
 * Benefits:
 * - Direct access to server functions
 * - Zero JavaScript shipped for this component
 * - Automatic code splitting
 */

import { getNotes } from "@/app/lib/notes";
import { NoteCard } from "@/app/components/NoteCard";
import { CreateNoteButton } from "@/app/components/CreateNoteButton";
import { SearchBar } from "@/app/components/SearchBar";
import styles from "./NotesList.module.css";

export const NotesList = async () => {
  // Server function call - happens on the server!
  const notes = await getNotes();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>
            <span className={styles.icon}>📝</span>
            RedwoodSDK Notes
          </h1>
          <p className={styles.subtitle}>
            A demo showcasing React Server Components & Server Functions
          </p>
        </div>
        <div className={styles.headerActions}>
          <CreateNoteButton />
        </div>
      </header>

      <div className={styles.searchSection}>
        <SearchBar />
      </div>

      <main className={styles.main}>
        {notes.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>📭</div>
            <h2>No notes yet</h2>
            <p>Create your first note to get started!</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {notes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        )}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>
            Built with{" "}
            <a
              href="https://docs.rwsdk.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              RedwoodSDK
            </a>{" "}
            • Deployed on{" "}
            <a
              href="https://workers.cloudflare.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Cloudflare Workers
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

