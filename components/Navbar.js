"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useNotes } from "@/context/NotesContext";

export default function Navbar() {
  const pathname = usePathname();
  const { notes } = useNotes();

  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="font-serif text-xl font-semibold tracking-tight">
          StudyBuddy AI
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className={`text-sm ${pathname === "/" ? "font-semibold text-brand" : "text-slate-600 hover:text-ink"}`}
          >
            Notes ({notes.length})
          </Link>
          <Link href="/new" className="btn-primary">
            New note
          </Link>
        </div>
      </nav>
    </header>
  );
}
