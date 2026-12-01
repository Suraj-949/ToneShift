import { useState } from "react";
import Header from "./components/Header.jsx";
import TextInput from "./components/TextInput.jsx";
import ToneSelector from "./components/ToneSelector.jsx";
import LengthToggle from "./components/LengthToggle.jsx";
import OutputArea from "./components/OutputArea.jsx";
import Icon from "./components/Icon.jsx";
import { TONES } from "./data/tones.js";
import { transformText } from "./lib/transform.js";

const PLACEHOLDER =
  "Paste your text here…\n\nExample: We should probably meet next week to discuss the proposal.";

function App() {
  const [text, setText] = useState("");
  const [tone, setTone] = useState("professional");
  const [length, setLength] = useState("original");
  const [output, setOutput] = useState("");
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toneLabel = TONES.find((t) => t.id === tone)?.label;
  const canSubmit = text.trim().length > 0 && !loading;

  const handleTransform = async (e) => {
    e?.preventDefault();
    if (!canSubmit) {
      setError("Paste or type some text first.");
      return;
    }

    setLoading(true);
    setError("");
    setOutput("");
    setStats(null);

    try {
      const result = await transformText({ text, tone, length });
      setOutput(result.output);
      setStats({ words: result.words, chars: result.chars });
    } catch (err) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />

      <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:py-10">
        <form
          onSubmit={handleTransform}
          className="grid gap-6 lg:grid-cols-2 lg:gap-8"
        >
          {/* ---------- Input column ---------- */}
          <section className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-slate-50/60 p-5 shadow-sm sm:p-6">
            <TextInput
              value={text}
              onChange={(v) => {
                setText(v);
                if (error) setError("");
              }}
              disabled={loading}
              placeholder={PLACEHOLDER}
            />

            <ToneSelector
              value={tone}
              onChange={setTone}
              disabled={loading}
            />

            <div className="mt-auto border-t border-slate-200/80 pt-5">
              <p className="mb-2 text-sm font-semibold text-slate-900">
                3 · Length
              </p>
              <LengthToggle
                value={length}
                onChange={setLength}
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className={[
                "inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-semibold text-white transition-all duration-150",
                canSubmit
                  ? "bg-brand-600 shadow-lg shadow-brand-600/25 hover:-translate-y-0.5 hover:bg-brand-700 active:translate-y-0"
                  : "cursor-not-allowed bg-slate-300",
              ].join(" ")}
            >
              {loading ? (
                <>
                  <Icon
                    name="loader"
                    className="h-4 w-4 animate-spin motion-reduce:animate-none"
                  />
                  Transforming…
                </>
              ) : (
                <>
                  <Icon name="wand" className="h-4 w-4" />
                  Transform
                  <Icon name="arrow" className="h-4 w-4" />
                </>
              )}
            </button>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700"
              >
                {error}
              </p>
            )}
          </section>

          {/* ---------- Output column ---------- */}
          <section className="lg:sticky lg:top-6 lg:self-start">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 className="text-sm font-semibold text-slate-900">
                4 · Result
              </h2>
              <span className="text-xs text-slate-500">
                One click to copy
              </span>
            </div>

            <OutputArea
              text={output}
              toneLabel={toneLabel}
              loading={loading}
              stats={stats}
            />
          </section>
        </form>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-slate-500 sm:flex-row">
          <p className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-600 text-white">
              <Icon name="wand" className="h-3.5 w-3.5" />
            </span>
            ToneShift — AI Text Transformer
          </p>
          <p className="text-xs text-slate-400">
            Frontend preview · no login, no history stored
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
