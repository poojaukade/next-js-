
"use server";

import { z } from "zod";

import { createNote as saveNote } from "@/lib/notes";

const noteSchema = z.object({
  title: z.string().trim().min(3, "Title must contain at least 3 characters").max(50, "Title cannot exceed 50 characters"),
  description: z.string().trim().min(5, "Description must contain at least 5 characters").max(500, "Description cannot exceed 500 characters"),
});

type ActionState = {
  success: boolean;
  message: string;
  errors?: {
    title?: string[];
    description?: string[];
  };
};

export const initialState: ActionState = {
  success: false,
  message: "",
};

export async function createNoteAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const rawData = {
    title: formData.get("title"),
    description: formData.get("description"),
  };

  const result = noteSchema.safeParse(rawData);

  if (!result.success) {
    return {
      success: false,
      message: "Please correct the errors",
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  try {
    await saveNote(result.data.title, result.data.description);

    return {
      success: true,
      message: "Note created successfully!",
    };
  } catch (error) {
    console.error("Failed to create note:", error);

    return {
      success: false,
      message: "Something went wrong while creating your note.",
    };
  }
}
