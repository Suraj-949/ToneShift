import Icon from "./Icon.jsx";

const features = [
  "No login",
  "No history stored",
  "Free to try",
  "Instant results",
];

export default function Header() {
  return (
    <header className="relative overflow-hidden border-b border-slate-200/70 bg-white">
      <div className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-6xl px-5">
        {/* Top bar */}
        <div className="flex items-center justify-between py-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm shadow-brand-600/30">
              <Icon name="wand" className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight text-slate-900">
              ToneShift
            </span>
          </div>

          <span className="hidden rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 sm:inline-flex">
            v1 · Frontend demo
          </span>
        </div>

        {/* Hero copy */}
        <div className="pb-12 pt-6 text-center sm:pb-14">
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
            Rewrite any text in{" "}
            <span className="bg-gradient-to-r from-brand-600 to-fuchsia-500 bg-clip-text text-transparent">
              a different tone
            </span>{" "}
            — instantly.
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Paste what you wrote, pick the voice you want, and get a rewritten
            version in one click. Professional for work, casual for chat,
            punchy for sales — then copy it and share.
          </p>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {features.map((f) => (
              <li
                key={f}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-600 shadow-sm"
              >
                <Icon name="check" className="h-3.5 w-3.5 text-brand-600" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
