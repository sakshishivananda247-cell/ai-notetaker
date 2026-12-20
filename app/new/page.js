import NoteEditor from "@/components/NoteEditor";

export default function NewNotePage() {
  return (
    <div className="space-y-5">
      <h1 className="font-serif text-3xl font-semibold tracking-tight">New note</h1>
      <NoteEditor />
    </div>
  );
}
