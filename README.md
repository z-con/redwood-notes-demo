# RedwoodSDK Notes Demo

A feature-rich notes application demonstrating the core capabilities of RedwoodSDK.

## 🎯 What This Demo Showcases

### React Server Components (RSC)
- **Server-side rendering** for optimal performance
- **Zero client JavaScript by default** - components only ship client code when needed
- **Direct backend access** in components without API routes
- **Automatic code splitting** for better performance

### Server Functions
- **Type-safe server operations** with full TypeScript inference
- **Secure backend logic** that never exposes sensitive code to the client
- **Seamless client-server communication** without REST endpoints
- **Edge computing** on Cloudflare Workers for global performance

### Modern Development Experience
- **Full TypeScript support** throughout the stack
- **Hot module reloading** for instant feedback
- **Type-safe routing** with compile-time checks
- **Client/Server boundaries** with clear separation

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Point your browser to the URL displayed in the terminal (e.g. `http://localhost:5173/`).

## 📁 Project Structure

```
src/
├── app/
│   ├── components/          # Client components
│   │   ├── NoteCard.tsx     # Interactive note card
│   │   ├── NoteEditor.tsx   # Note editing with state
│   │   ├── SearchBar.tsx    # Search with debouncing
│   │   └── ...
│   ├── lib/
│   │   └── notes.ts         # Server functions for CRUD
│   ├── pages/               # Server Components (routes)
│   │   ├── NotesList.tsx    # Main notes list
│   │   ├── NoteView.tsx     # Individual note view
│   │   └── NewNote.tsx      # Create new note
│   ├── shared/
│   │   └── links.ts         # Type-safe routing
│   └── Document.tsx         # Root HTML document
├── client.tsx               # Client entry point
└── worker.tsx               # Server/Worker entry point
```

## 🎨 Key Features

### 1. **Notes CRUD Operations**
- Create, read, update, and delete notes
- All operations use server functions
- Type-safe API with full TypeScript inference

### 2. **Real-time Search**
- Debounced search with instant results
- Server-side filtering
- Smooth UX with React transitions

### 3. **Modern UI**
- Beautiful gradient design
- Responsive layout
- Smooth animations and transitions
- Mobile-friendly interface

### 4. **Developer Experience**
- No API routes needed - server functions handle it all
- Automatic type safety from server to client
- Clear client/server boundaries with "use client" directive
- Hot reloading during development

## 🔧 How It Works

### Server Components
Server Components render on the server and stream HTML to the client. They can directly access backend resources:

```tsx
// This runs on the server!
export const NotesList = async () => {
  const notes = await getNotes(); // Direct server function call
  return <div>{notes.map(note => ...)}</div>;
};
```

### Server Functions
Functions marked with `"use server"` run securely on the server and can be called from client components:

```tsx
"use server"
export async function createNote(data: NoteInput) {
  // Runs on Cloudflare Workers
  // Full access to databases, APIs, etc.
  return await db.notes.insert(data);
}
```

### Client Components
Components marked with `"use client"` include interactivity:

```tsx
"use client"
export const NoteEditor = () => {
  const [title, setTitle] = useState("");
  
  const handleSubmit = async () => {
    await createNote({ title }); // Call server function
  };
  
  return <form onSubmit={handleSubmit}>...</form>;
};
```

## 🌍 Deployment

Deploy to Cloudflare Workers with a single command:

```bash
npm run release
```

Your app will be deployed globally to Cloudflare's edge network, running close to your users worldwide.

## 📚 Learn More

- [RedwoodSDK Documentation](https://docs.rwsdk.com/)
- [React Server Components](https://react.dev/reference/rsc/server-components)
- [Cloudflare Workers](https://developers.cloudflare.com/workers)

## 💡 Next Steps

This demo uses in-memory storage. For production, you'd want to:

1. **Add persistence** with Cloudflare D1 (SQLite) or KV storage
2. **Add authentication** with Cloudflare Access or your auth provider
3. **Add rich text editing** with a markdown editor
4. **Add file uploads** with Cloudflare R2
5. **Add real-time collaboration** with Durable Objects

## 🤝 Contributing

This is a demo application. Feel free to fork and modify it for your own projects!

## 📄 License

MIT
