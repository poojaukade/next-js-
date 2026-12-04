import NoteForm from "./NoteForm";

export default function NewNotePage() {
  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Create New Note
      </h1>

      <NoteForm />
    </main>
  );
}