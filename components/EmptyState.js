import Link from "next/link";

export default function EmptyState({ filtered }) {
  return (
    <div className="rounded-lg border border-dashed border-rule bg-white px-6 py-12 text-center">
      <p className="font-serif text-lg">{filtered ? "No notes match your search" : "No notes yet"}</p>
      <p className="mt-1 text-sm text-slate-600">
        {filtered ? "Try different words, or clear the tag filter." : "Write your first note and let AI do the tidying."}
      </p>
      {!filtered && (
        <Link href="/new" className="btn-primary mt-4">
          Write a note
        </Link>
      )}
    </div>
  );
}
