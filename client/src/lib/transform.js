/**
 * Calls the backend to rewrite text in the requested tone.
 *
 * POST /api/transform  { text, tone, length }
 * → { success, output, words, chars }  or  { success: false, message }
 *
 * The Vite dev server proxies `/api` to the Express server on :5000.
 * For a deployed build, set VITE_API_BASE (e.g. "https://api.example.com")
 * or serve the client from the same origin as the API.
 */
const API_BASE = import.meta.env.VITE_API_BASE ?? "";

/**
 * Safety net for model output: strip stray code fences and fix
 * duplicated/collapsed spacing before the text reaches the UI.
 * (The server normalises too — this guards against either side drifting.)
 */
function normalizeOutput(value) {
  if (typeof value !== "string") return "";

  const text = value
    .replace(/^```[a-zA-Z]*\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  return text
    .split("\n")
    .map((line) =>
      line
        .replace(/[ \t]+/g, " ")
        .replace(/\s+([,.;:!?])/g, "$1")
        .trim(),
    )
    .join("\n")
    .trim();
}

export async function transformText({ text, tone, length }) {
  // The UI offers shorter / medium / longer; the backend expects
  // shorter / same / longer — map before sending.
  const lengthMap = { shorter: "shorter", medium: "same", longer: "longer" };

  let response;
  try {
    response = await fetch(`${API_BASE}/api/transform`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, tone, length: lengthMap[length] ?? "same" }),
      signal: AbortSignal.timeout(60_000),
    });
  } catch (err) {
    if (err?.name === "TimeoutError") {
      throw new Error("The request timed out. Please try again.");
    }
    throw new Error(
      "Could not reach the server. Make sure the backend is running on port 5000.",
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    // Non-JSON response (e.g. a proxy error page).
  }

  if (!response.ok || !data?.success) {
    throw new Error(
      data?.message || "Something went wrong while transforming your text.",
    );
  }

  const output = normalizeOutput(data.output);
  if (!output) {
    throw new Error("The AI returned an empty response. Please try again.");
  }

  return {
    output,
    words: output.split(/\s+/).length,
    chars: output.length,
  };
}
