
import "server-only";

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import type { Note } from "@/types/note";

const filePath = path.join(process.cwd(), "data", "notes.json");

async function readNotes(): Promise<Note[]> {
  try {
    console.log("Reading notes from:", filePath);
    const fileContent = await readFile(filePath, "utf-8");

    return JSON.parse(fileContent) as Note[];
  } catch (error) {
    console.error("Error reading notes:", error);
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeNotes(notes: Note[]): Promise<void> {
  await writeFile(filePath, JSON.stringify(notes, null, 2), "utf-8");
}

export async function getNotes(): Promise<Note[]> {
  return readNotes();
}

export async function createNote(
  title: string,
  description: string
): Promise<Note> {
  const notes = await readNotes();

  const now = new Date().toISOString();

  const newNote: Note = {
    id: randomUUID(),
    title,
    description,
    createdAt: now,
    updatedAt: now,
  };

  notes.push(newNote);

  await writeNotes(notes);

  return newNote;
}

export async function updateNote(
  id: string,
  title: string,
  description: string
): Promise<Note | null> {
  const notes = await readNotes();

  const noteIndex = notes.findIndex((note) => note.id === id);

  if (noteIndex === -1) {
    return null;
  }

  const updatedNote: Note = {
    ...notes[noteIndex],
    title,
    description,
    updatedAt: new Date().toISOString(),
  };

  notes[noteIndex] = updatedNote;

  await writeNotes(notes);

  return updatedNote;
}

export async function deleteNote(id: string): Promise<boolean> {
  const notes = await readNotes();

  const filteredNotes = notes.filter((note) => note.id !== id);

  if (filteredNotes.length === notes.length) {
    return false;
  }

  await writeNotes(filteredNotes);

  return true;
}
