// Client helper: calls our own Next.js API route (the Gemini key stays on the server).
export async function callAI(payload) {
  const res = await fetch("/api/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "The AI request failed. Try again.");
  return data.result;
}
