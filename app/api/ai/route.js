import { NextResponse } from "next/server";

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash";
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

const TASKS = {
  summarize: {
    json: false,
    prompt: (text) =>
      `Summarize the note below as 3 to 6 short bullet points. Start each line with "- ". No intro or outro.\n\nNOTE:\n${text}`,
  },
  actions: {
    json: true,
    prompt: (text) =>
      `Extract action items from the note below. Return JSON: {"items":[{"task":string,"due":string|null}]}. Use null when no deadline is mentioned. Return {"items":[]} if there are none.\n\nNOTE:\n${text}`,
  },
  tags: {
    json: true,
    prompt: (text) =>
      `Suggest a short title (max 8 words) and 2 to 5 lowercase one-word tags for the note below. Return JSON: {"title":string,"tags":string[]}.\n\nNOTE:\n${text}`,
  },
  rewrite: {
    json: false,
    prompt: (text) =>
      `Clean up the note below: fix spelling and grammar, remove filler, and organize it with short lines. Keep every fact. Return only the rewritten note as plain text.\n\nNOTE:\n${text}`,
  },
  quiz: {
    json: true,
    prompt: (text) =>
      `Write 3 to 5 study questions with short answers based only on the note below. Return JSON: {"questions":[{"q":string,"a":string}]}.\n\nNOTE:\n${text}`,
  },
};

function buildSearchPrompt(query, notes) {
  const list = notes
    .map((n) => `ID: ${n.id}\nTITLE: ${n.title}\nTEXT: ${String(n.content).slice(0, 600)}`)
    .join("\n---\n");
  return `A user is searching their notes. Find the notes that best match the meaning of the query, even if the words differ. Return JSON: {"ids":string[]} with at most 8 ids, best match first. Return {"ids":[]} if nothing matches.\n\nQUERY: ${query}\n\nNOTES:\n${list}`;
}

export async function POST(request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is missing. Add it to .env.local and restart the server." },
      { status: 500 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { task, text, query, notes } = body;
  let prompt;
  let wantsJson = true;

  if (task === "search") {
    if (!query?.trim() || !Array.isArray(notes) || notes.length === 0) {
      return NextResponse.json({ error: "Enter a search and add some notes first." }, { status: 400 });
    }
    prompt = buildSearchPrompt(query.trim().slice(0, 200), notes.slice(0, 60));
  } else if (TASKS[task]) {
    if (!text || text.trim().length < 20) {
      return NextResponse.json({ error: "Write at least a sentence or two before using AI." }, { status: 400 });
    }
    prompt = TASKS[task].prompt(text.slice(0, 8000));
    wantsJson = TASKS[task].json;
  } else {
    return NextResponse.json({ error: "Unknown AI task." }, { status: 400 });
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: wantsJson ? { responseMimeType: "application/json" } : {},
      }),
    });

        if (!res.ok) {
      const errText = await res.text();
      console.error("Gemini error:", res.status, errText);
      const status = res.status === 429 ? 429 : 502;
      const msg = res.status === 429 ? "AI rate limit reached. Wait a minute and try again." : "The AI service returned an error.";
      return NextResponse.json({ error: msg }, { status });
    }

    const data = await res.json();
    const raw = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ?? "";
    if (!raw) return NextResponse.json({ error: "The AI returned an empty answer. Try again." }, { status: 502 });

    if (!wantsJson) return NextResponse.json({ result: raw.trim() });

    try {
      return NextResponse.json({ result: JSON.parse(raw) });
    } catch {
      return NextResponse.json({ error: "Could not read the AI answer. Try again." }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ error: "Could not reach the AI service." }, { status: 502 });
  }
}
