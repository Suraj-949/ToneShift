/**
 * Backend placeholder — no local/demo transformation happens here.
 *
 * v1 integration point: replace the body of this function with a real
 * request once the API exists, e.g.
 *
 *   const res = await fetch("/api/transform", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify({ text, tone, length }),
 *   });
 *   if (!res.ok) throw new Error("Transformation failed.");
 *   return res.json(); // { output: string, words: number, chars: number }
 *
 * Until then it rejects, and the UI surfaces the message as an error.
 */
export async function transformText({ text, tone, length }) {
  void text;
  void tone;
  void length;

  throw new Error(
    "Backend not connected yet — the AI rewrite endpoint will be wired in next.",
  );
}
