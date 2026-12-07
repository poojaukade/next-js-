"use client";

import { useActionState } from "react";
import { updateNoteAction } from "@/app/actions/notes";
import { initialState } from "@/types/note-action";

type EditNoteFormProps = {
  id: string;
  title: string;
  description: string;
};

export default function EditNoteForm({
  id,
  title,
  description,
}: EditNoteFormProps) {
  const updateNoteWithId = updateNoteAction.bind(null, id);

  const [state, formAction, isPending] = useActionState(
    updateNoteWithId,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="title" className="block mb-2">
          Title
        </label>

        <input
          id="title"
          name="title"
          type="text"
          defaultValue={title}
          className="w-full border rounded-lg p-3"
        />

        {state.errors?.title && (
          <p className="text-red-500 text-sm mt-1">
            {state.errors.title[0]}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block mb-2">
          Description
        </label>

        <textarea
          id="description"
          name="description"
          defaultValue={description}
          rows={5}
          className="w-full border rounded-lg p-3"
        />

        {state.errors?.description && (
          <p className="text-red-500 text-sm mt-1">
            {state.errors.description[0]}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending ? "Updating..." : "Update Note"}
      </button>

      {state.message && (
        <p className="text-red-500 text-sm">{state.message}</p>
      )}
    </form>
  );
}