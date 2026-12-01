import { LENGTH_OPTIONS } from "../data/tones.js";

export default function LengthToggle({ value, onChange, disabled }) {
  return (
    <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
      {LENGTH_OPTIONS.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            disabled={disabled}
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            className={[
              "rounded-lg px-3.5 py-1.5 text-xs font-medium transition sm:text-sm",
              active
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-800",
              disabled ? "cursor-not-allowed opacity-60" : "",
            ].join(" ")}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
