/**
 * Notes Data Layer
 * 
 * This module demonstrates RedwoodSDK's server functions for backend logic.
 * In production, this would connect to Cloudflare D1 or KV storage.
 * For demo purposes, we're using in-memory storage.
 */

"use server";

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
}

// In-memory storage (in production, use Cloudflare D1 or KV)
const notes = new Map<string, Note>();

// Demo data - initialize immediately
const demoNotes: Note[] = [
      {
        id: "1",
        title: "Welcome to RedwoodSDK Notes",
        content: `# Welcome! 🎉

This demo showcases RedwoodSDK's key features:

## React Server Components
- Server-side rendering for optimal performance
- Automatic code splitting
- Zero client-side JavaScript by default

## Server Functions
- Type-safe server-side data operations
- Seamless client-server communication
- Runs on Cloudflare Workers at the edge

## Modern Development Experience
- Full TypeScript support
- Hot module reloading
- Deploy to the edge in seconds

Try creating a new note to see server functions in action!`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tags: ["welcome", "demo"],
      },
      {
        id: "2",
        title: "React Server Components",
        content: `React Server Components (RSC) allow you to build UIs that render on the server.

## Benefits:
- **Zero Bundle Size**: Server Components don't ship to the client
- **Direct Backend Access**: Fetch data directly in your components
- **Automatic Code Splitting**: Only send what's needed
- **Improved Performance**: Faster initial page loads

## Example:
\`\`\`tsx
// This runs on the server!
export const NotesList = async () => {
  const notes = await getNotes(); // Direct database access
  return <div>{notes.map(note => ...)}</div>;
};
\`\`\``,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
        tags: ["rsc", "react", "tutorial"],
      },
      {
        id: "3",
        title: "Server Functions Deep Dive",
        content: `Server Functions are the backbone of RedwoodSDK's backend logic.

## What are Server Functions?
Functions marked with "use server" that run securely on the server.

## Key Features:
- **Type Safety**: Full TypeScript inference from server to client
- **Security**: Never expose sensitive logic to the client
- **Performance**: Run at the edge, close to your users
- **Simple API**: Just async functions, no REST endpoints needed

## Example:
\`\`\`tsx
"use server"
export async function createNote(data: NoteInput) {
  // This runs on Cloudflare Workers
  return await db.notes.insert(data);
}
\`\`\``,
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        updatedAt: new Date(Date.now() - 172800000).toISOString(),
        tags: ["server-functions", "tutorial"],
      },
    ];

// Initialize the notes map with demo data
demoNotes.forEach((note) => notes.set(note.id, note));

/**
 * Get all notes
 * Server Function - runs on Cloudflare Workers
 */
export async function getNotes(): Promise<Note[]> {
  return Array.from(notes.values()).sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

/**
 * Get a single note by ID
 * Server Function - runs on Cloudflare Workers
 */
export async function getNote(id: string): Promise<Note | undefined> {
  return notes.get(id);
}

/**
 * Create a new note
 * Server Function - runs on Cloudflare Workers
 */
export async function createNote(
  data: Omit<Note, "id" | "createdAt" | "updatedAt">
): Promise<Note> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const note: Note = {
    ...data,
    id,
    createdAt: now,
    updatedAt: now,
  };
  notes.set(id, note);
  return note;
}

/**
 * Update an existing note
 * Server Function - runs on Cloudflare Workers
 */
export async function updateNote(
  id: string,
  data: Partial<Omit<Note, "id" | "createdAt" | "updatedAt">>
): Promise<Note | undefined> {
  const note = notes.get(id);
  if (!note) return undefined;

  const updatedNote: Note = {
    ...note,
    ...data,
    updatedAt: new Date().toISOString(),
  };
  notes.set(id, updatedNote);
  return updatedNote;
}

/**
 * Delete a note
 * Server Function - runs on Cloudflare Workers
 */
export async function deleteNote(id: string): Promise<boolean> {
  return notes.delete(id);
}

/**
 * Search notes by title or content
 * Server Function - runs on Cloudflare Workers
 */
export async function searchNotes(query: string): Promise<Note[]> {
  const lowercaseQuery = query.toLowerCase();
  return Array.from(notes.values())
    .filter(
      (note) =>
        note.title.toLowerCase().includes(lowercaseQuery) ||
        note.content.toLowerCase().includes(lowercaseQuery) ||
        note.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
    )
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
}

