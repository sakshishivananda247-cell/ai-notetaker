"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useNotes } from "@/context/NotesContext";
import NoteEditor from "@/components/NoteEditor";
import Spinner from "@/components/Spinner";

export default function NoteDetailPage() {
  const { id } = useParams();
  const { ready, getNote } = useNotes();
  const note = getNote(id);

  if (!ready) return <Spinner label="Loading note" />;

  if (!note) {
    return (
      <div className="rounded-lg border border-dashed border-rule bg-white px-6 py-12 text-center">
        <p className="font-serif text-lg">This note doesn’t exist</p>
        <p className="mt-1 text-sm text-slate-600">It may have been deleted.</p>
        <Link href="/" className="btn-primary mt-4">Back to notes</Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <h1 className="font-serif text-3xl font-semibold tracking-tight">Edit note</h1>
      <NoteEditor note={note} />
    </div>
  );
}
