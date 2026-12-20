"use client";
import { useMemo, useState } from "react";
import { useNotes } from "@/context/NotesContext";
import { callAI } from "@/lib/ai";
import SearchBar from "@/components/SearchBar";
import NoteList from "@/components/NoteList";
import EmptyState from "@/components/EmptyState";
import ErrorBanner from "@/components/ErrorBanner";
import Spinner from "@/components/Spinner";

export default function HomePage() {
  const { notes, ready, deleteNote } = useNotes();
  const [query, setQuery] = useState("");
  const [smart, setSmart] = useState(false);
  const [activeTag, setActiveTag] = useState("");
  const [aiIds, setAiIds] = useState(null); // null = no AI search applied
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const allTags = useMemo(() => [...new Set(notes.flatMap((n) => n.tags || []))].sort(), [notes]);

  const visible = useMemo(() => {
    let list = notes;
    if (activeTag) list = list.filter((n) => n.tags?.includes(activeTag));
    if (smart && aiIds) {
      return aiIds.map((id) => list.find((n) => n.id === id)).filter(Boolean);
    }
    if (!smart && query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((n) => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q));
    }
    return list;
  }, [notes, query, smart, aiIds, activeTag]);

  const handleSmartSearch = async () => {
    setLoading(true);
    setError("");
    try {
      const result = await callAI({
        task: "search",
        query,
        notes: notes.map(({ id, title, content }) => ({ id, title, content })),
      });
      setAiIds(result.ids || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleQueryChange = (value) => {
    setQuery(value);
    setAiIds(null);
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-serif text-3xl font-semibold tracking-tight">Your notes</h1>
        <p className="mt-1 text-slate-600">Write it messy. Let AI sort it out.</p>
      </div>

      <SearchBar
        query={query}
        onQueryChange={handleQueryChange}
        smart={smart}
        onSmartChange={(v) => { setSmart(v); setAiIds(null); }}
        onSmartSearch={handleSmartSearch}
        loading={loading}
      />

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
          <button
            onClick={() => setActiveTag("")}
            className={`rounded-full border px-3 py-1 text-xs ${activeTag === "" ? "border-brand bg-brand text-white" : "border-rule bg-white"}`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag === activeTag ? "" : tag)}
              className={`rounded-full border px-3 py-1 text-xs ${activeTag === tag ? "border-brand bg-brand text-white" : "border-rule bg-white"}`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <ErrorBanner message={error} onDismiss={() => setError("")} />

      {!ready ? (
        <Spinner label="Loading notes" />
      ) : visible.length === 0 ? (
        <EmptyState filtered={notes.length > 0} />
      ) : (
        <NoteList notes={visible} onDelete={deleteNote} />
      )}
    </div>
  );
}
