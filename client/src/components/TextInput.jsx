const MAX = 4000;

export default function TextInput({ value, onChange, disabled, placeholder }) {
  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-semibold text-slate-900">1 · Your text</h2>
        <span className="text-xs tabular-nums text-slate-500">
          {words} words · {value.length}/{MAX}
        </span>
      </div>

      <div className="relative">
        <textarea
          value={value}
          disabled={disabled}
          maxLength={MAX}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={7}
          aria-label="Original text"
          className="thin-scroll w-full resize-y rounded-2xl border border-slate-200 bg-white p-4 text-[15px] leading-relaxed text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-4 focus:ring-brand-500/15 disabled:cursor-not-allowed disabled:opacity-60"
        />

        {value.length > 0 && !disabled && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-3 top-3 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-500 shadow-sm transition hover:border-slate-300 hover:text-slate-700"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
