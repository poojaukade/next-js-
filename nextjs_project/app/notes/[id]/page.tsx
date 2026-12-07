import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getNotes } from "@/lib/notes";
import EditNoteForm from "./edit/EditNoteForm";

async function EditNoteContent({ id }: { id: string }) {
  const notes = await getNotes();

  const note = notes.find((item) => item.id === id);

  if (!note) {
    notFound();
  }

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">Edit Note</h1>

      <EditNoteForm
        id={note.id}
        title={note.title}
        description={note.description}
      />
    </>
  );
}

export default async function EditNotePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="max-w-2xl mx-auto p-6">
      <Suspense fallback={<p>Loading note...</p>}>
        <EditNoteContent id={id} />
      </Suspense>
    </main>
  );
}