import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";

function EmptyState() {
  return (
    <div className="flex h-full min-h-48 flex-col items-center justify-center gap-3 px-6 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <Icon name="sparkles" className="h-5 w-5" />
      </span>
      <p className="text-sm font-medium text-slate-600">
        Your rewritten text will appear here
      </p>
      <p className="max-w-xs text-xs leading-relaxed text-slate-400">
        Pick a tone, hit Transform, then copy the result in one click.
      </p>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex h-full min-h-48 flex-col items-center justify-center gap-3 px-6 text-center">
      <Icon
        name="loader"
        className="h-7 w-7 animate-spin text-brand-500 motion-reduce:animate-none"
      />
      <p className="text-sm font-medium text-slate-600">
        Rewriting in your chosen tone…
      </p>
    </div>
  );
}

export default function OutputArea({ text, toneLabel, loading, stats }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API unavailable (e.g. insecure context) — fallback.
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
  };

  const hasText = Boolean(text);

  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
          <span className="truncate text-sm font-semibold text-slate-900">
            Transformed
          </span>
          {toneLabel && (
            <span className="hidden shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 sm:inline">
              {toneLabel}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          disabled={!hasText || loading}
          className={[
            "inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:text-sm",
            copied
              ? "bg-emerald-500 text-white"
              : "bg-slate-900 text-white hover:bg-slate-700",
            !hasText || loading ? "cursor-not-allowed opacity-40" : "",
          ].join(" ")}
        >
          <Icon name={copied ? "check" : "copy"} className="h-3.5 w-3.5" />
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <div className="thin-scroll max-h-[26rem] flex-1 overflow-y-auto p-4">
        {loading ? (
          <LoadingState />
        ) : hasText ? (
          <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-slate-700">
            {text}
          </p>
        ) : (
          <EmptyState />
        )}
      </div>

      {hasText && !loading && stats && (
        <div className="border-t border-slate-100 px-4 py-2.5 text-[11px] tabular-nums text-slate-400">
          {stats.words} words · {stats.chars} characters
        </div>
      )}
    </div>
  );
}
