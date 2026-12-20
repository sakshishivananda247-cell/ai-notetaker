"use client";
import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "ai-notetaker:notes";
const NotesContext = createContext(null);

const WELCOME = [
  {
    id: "welcome",
    title: "Welcome: try the AI tools",
    content:
      "Open this note and press Summarize, Find action items, or Make quiz.\nExample: Finish the project report by Friday. Email Priya about the design review on Monday. Book lab slot before 20 Dec.",
    tags: ["welcome"],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [ready, setReady] = useState(false);

  // Load once on the client
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      setNotes(saved ? JSON.parse(saved) : WELCOME);
    } catch {
      setNotes(WELCOME);
    }
    setReady(true);
  }, []);

  // Save on every change (after the first load)
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [notes, ready]);

  const addNote = ({ title, content, tags }) => {
    const now = new Date().toISOString();
    const note = { id: crypto.randomUUID(), title, content, tags, createdAt: now, updatedAt: now };
    setNotes((prev) => [note, ...prev]);
    return note;
  };

  const updateNote = (id, changes) =>
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...changes, updatedAt: new Date().toISOString() } : n))
    );

  const deleteNote = (id) => setNotes((prev) => prev.filter((n) => n.id !== id));

  const getNote = (id) => notes.find((n) => n.id === id);

  return (
    <NotesContext.Provider value={{ notes, ready, addNote, updateNote, deleteNote, getNote }}>
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error("useNotes must be used inside <NotesProvider>");
  return ctx;
}
