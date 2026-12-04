"use client";

import { useActionState } from "react";

import { createNoteAction } from "@/app/actions/notes";
import { initialState } from "@/types/note-action";

export default function NoteForm() {
  const [state, formAction, isPending] = useActionState(
    createNoteAction,
    initialState
  );

  return (
    <form action={formAction}>
     <div className="space-y-4">
  <div>
    <label htmlFor="title">Title</label>
    <input
      id="title"
      name="title"
      type="text"
      className="w-full border rounded p-2"
      placeholder="Enter note title"
    />

    {state.errors?.title && (
      <p className="text-red-500 text-sm">
        {state.errors.title[0]}
      </p>
    )}
  </div>

  <div>
    <label htmlFor="description">Description</label>
    <textarea
      id="description"
      name="description"
      className="w-full border rounded p-2"
      placeholder="Enter note description"
    />

    {state.errors?.description && (
      <p className="text-red-500 text-sm">
        {state.errors.description[0]}
      </p>
    )}
  </div>

  <button
  type="submit"
  disabled={isPending}
  className="bg-blue-600 text-white px-5 py-2 rounded cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
>
  {isPending ? "Saving..." : "Create Note"}
</button>

  {state.message && (
    <p className={state.success ? "text-green-600" : "text-red-500"}>
      {state.message}
    </p>
  )}
</div>
    </form>
  );
}