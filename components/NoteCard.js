"use client";
import Link from "next/link";

export default function NoteCard({ note, onDelete }) {
  const { id, title, content, tags, updatedAt } = note;

  return (
    <article className="flex flex-col rounded-lg border border-rule bg-white p-4">
      <Link href={`/notes/${id}`} className="group flex-1">
        <h3 className="font-serif text-lg font-semibold leading-snug group-hover:text-brand">{title}</h3>
        <p className="mt-2 line-clamp-3 whitespace-pre-line text-sm text-slate-600">{content}</p>
      </Link>

      {tags?.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <li key={t} className="rounded bg-brand-soft px-2 py-0.5 text-xs text-brand-dark">
              {t}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex items-center justify-between border-t border-rule pt-3 text-xs text-slate-500">
        <time dateTime={updatedAt}>{new Date(updatedAt).toLocaleDateString()}</time>
        <button
          onClick={() => onDelete(id)}
          className="text-red-700 hover:underline"
          aria-label={`Delete ${title}`}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
