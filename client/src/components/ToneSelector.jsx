import { TONES } from "../data/tones.js";
import Icon from "./Icon.jsx";

export default function ToneSelector({ value, onChange, disabled }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold text-slate-900">
          2 · Pick a tone
        </h2>
        <span className="text-xs text-slate-500">
          {TONES.find((t) => t.id === value)?.hint}
        </span>
      </div>

      <div
        role="radiogroup"
        aria-label="Tone"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-2"
      >
        {TONES.map((tone) => {
          const active = tone.id === value;
          return (
            <button
              key={tone.id}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={disabled}
              onClick={() => onChange(tone.id)}
              className={[
                "group flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left transition-all duration-150",
                active
                  ? "border-brand-500 bg-brand-50 ring-2 ring-brand-500/40 shadow-sm"
                  : "border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/50",
                disabled ? "cursor-not-allowed opacity-60" : "",
              ].join(" ")}
            >
              <span
                className={[
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
                  active
                    ? "bg-brand-600 text-white"
                    : "bg-slate-100 text-slate-500 group-hover:bg-brand-100 group-hover:text-brand-600",
                ].join(" ")}
              >
                <Icon name={tone.icon} className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block whitespace-normal break-words text-sm font-medium text-slate-800">
                  {tone.label}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
