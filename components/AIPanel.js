"use client";
import { useState } from "react";
import { callAI } from "@/lib/ai";
import Spinner from "./Spinner";
import ErrorBanner from "./ErrorBanner";

const TOOLS = [
  { task: "summarize", label: "Summarize" },
  { task: "actions", label: "Find action items" },
  { task: "tags", label: "Suggest title & tags" },
  { task: "rewrite", label: "Clean up text" },
  { task: "quiz", label: "Make quiz" },
];

export default function AIPanel({ content, onAppend, onApplyTitleTags, onReplaceContent }) {
  const [active, setActive] = useState(null); // task currently running
  const [results, setResults] = useState({}); // { summarize: "...", actions: {...}, ... }
  const [error, setError] = useState("");
  const [showAnswers, setShowAnswers] = useState(false);

  const run = async (task) => {
    setActive(task);
    setError("");
    try {
      const result = await callAI({ task, text: content });
      setResults((prev) => ({ ...prev, [task]: result }));
      if (task === "quiz") setShowAnswers(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setActive(null);
    }
  };

  const { summarize, actions, tags, rewrite, quiz } = results;

  return (
    <aside className="rounded-lg border border-rule bg-white p-4" aria-label="AI tools">
      <h2 className="font-serif text-lg font-semibold">AI tools</h2>
      <p className="mt-1 text-sm text-slate-600">Works on the text in your note. Nothing changes until you press an apply button.</p>

      <div className="mt-3 flex flex-wrap gap-2">
        {TOOLS.map(({ task, label }) => (
          <button key={task} onClick={() => run(task)} disabled={active !== null} className="btn-ghost">
            {label}
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-3">
        {active && <Spinner label="Thinking" />}
        <ErrorBanner message={error} onDismiss={() => setError("")} />

        {summarize && (
          <Result title="Summary" onApply={() => onAppend(`\n\nSummary:\n${summarize}`)} applyLabel="Add to note">
            <p className="whitespace-pre-line">{summarize}</p>
          </Result>
        )}

        {actions && (
          <Result
            title="Action items"
            onApply={() =>
              onAppend(
                `\n\nAction items:\n${actions.items.map((i) => `- [ ] ${i.task}${i.due ? ` (due ${i.due})` : ""}`).join("\n")}`
              )
            }
            applyLabel="Add to note"
            canApply={actions.items?.length > 0}
          >
            {actions.items?.length ? (
              <ul className="space-y-1">
                {actions.items.map((i, idx) => (
                  <li key={idx}>
                    {i.task} {i.due && <span className="text-slate-500">(due {i.due})</span>}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No action items found in this note.</p>
            )}
          </Result>
        )}

        {tags && (
          <Result title="Title and tags" onApply={() => onApplyTitleTags(tags)} applyLabel="Use these">
            <p className="font-medium">{tags.title}</p>
            <p className="text-slate-600">{tags.tags?.join(", ")}</p>
          </Result>
        )}

        {rewrite && (
          <Result title="Cleaned-up text" onApply={() => onReplaceContent(rewrite)} applyLabel="Replace note text">
            <p className="whitespace-pre-line">{rewrite}</p>
          </Result>
        )}

        {quiz && (
          <Result title="Quiz" canApply={false}>
            <ol className="list-decimal space-y-2 pl-5">
              {quiz.questions?.map((qa, idx) => (
                <li key={idx}>
                  {qa.q}
                  {showAnswers && <div className="text-brand-dark">{qa.a}</div>}
                </li>
              ))}
            </ol>
            <button className="btn-ghost mt-2" onClick={() => setShowAnswers((v) => !v)}>
              {showAnswers ? "Hide answers" : "Show answers"}
            </button>
          </Result>
        )}
      </div>
    </aside>
  );
}

function Result({ title, children, onApply, applyLabel, canApply = true }) {
  return (
    <section className="rounded-md bg-marker/60 p-3 text-sm">
      <div className="mb-1 flex items-center justify-between gap-2">
        <h3 className="font-semibold">{title}</h3>
        {onApply && canApply && (
          <button onClick={onApply} className="btn-ghost px-2 py-1 text-xs">
            {applyLabel}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}
