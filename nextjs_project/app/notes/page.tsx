
import { getNotes } from "@/lib/notes";

export default async function NotesPage() {
  const notes = await getNotes();

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">My Notes</h1>

      {notes.length === 0 ? (
        <p>No notes available. Create your first note!</p>
      ) : (
        <div className="space-y-4">
          {notes.map((note) => (
            <article
              key={note.id}
              className="border rounded-lg p-4"
            >
              <h2 className="text-xl font-semibold">
                {note.title}
              </h2>

              <p className="mt-2 text-gray-600">
                {note.description}
              </p>

              <p className="mt-3 text-sm text-gray-400">
                Created: {new Date(note.createdAt).toLocaleString()}
              </p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
