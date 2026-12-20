"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useNotes } from "@/context/NotesContext";
import AIPanel from "./AIPanel";

const parseTags = (str) =>
  [...new Set(str.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean))].slice(0, 8);

export default function NoteEditor({ note }) {
  const router = useRouter();
  const { addNote, updateNote, deleteNote } = useNotes();
  const isEdit = Boolean(note);

  const [form, setForm] = useState({
    title: note?.title ?? "",
    content: note?.content ?? "",
    tags: note?.tags?.join(", ") ?? "",
  });
  const [errors, setErrors] = useState({});

  const setField = (name, value) => setForm((f) => ({ ...f, [name]: value }));
  const handleChange = (e) => setField(e.target.name, e.target.value);

  const validate = () => {
    const next = {};
    if (form.title.trim().length < 3) next.title = "Give the note a title of at least 3 characters.";
    if (form.content.trim().length < 10) next.content = "Write at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const data = { title: form.title.trim(), content: form.content.trim(), tags: parseTags(form.tags) };
    if (isEdit) updateNote(note.id, data);
    else addNote(data);
    router.push("/");
  };

  const handleDelete = () => {
    if (window.confirm("Delete this note? This cannot be undone.")) {
      deleteNote(note.id);
      router.push("/");
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="title" className="mb-1 block text-sm font-medium">Title</label>
          <input id="title" name="title" className="field font-serif text-lg" value={form.title} onChange={handleChange} aria-invalid={Boolean(errors.title)} />
          {errors.title && <p className="mt-1 text-sm text-red-700">{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="content" className="mb-1 block text-sm font-medium">Note</label>
          <textarea
            id="content"
            name="content"
            rows={14}
            className="field ruled resize-y"
            value={form.content}
            onChange={handleChange}
            aria-invalid={Boolean(errors.content)}
          />
          {errors.content && <p className="mt-1 text-sm text-red-700">{errors.content}</p>}
        </div>

        <div>
          <label htmlFor="tags" className="mb-1 block text-sm font-medium">Tags (separated by commas)</label>
          <input id="tags" name="tags" className="field" value={form.tags} onChange={handleChange} placeholder="lecture, exam, ideas" />
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="submit" className="btn-primary">{isEdit ? "Save changes" : "Save note"}</button>
          <button type="button" className="btn-ghost" onClick={() => router.push("/")}>Cancel</button>
          {isEdit && (
            <button type="button" className="btn-danger ml-auto" onClick={handleDelete}>Delete note</button>
          )}
        </div>
      </form>

      <AIPanel
        content={form.content}
        onAppend={(text) => setField("content", form.content + text)}
        onReplaceContent={(text) => setField("content", text)}
        onApplyTitleTags={({ title, tags }) => {
          setForm((f) => ({ ...f, title: title || f.title, tags: (tags || []).join(", ") }));
        }}
      />
    </div>
  );
}
