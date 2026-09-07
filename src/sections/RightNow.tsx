const STATUS = [
  { label: "gaming", value: "idle" },
  { label: "streaming", value: "offline" },
  { label: "building", value: "this site" },
  { label: "listening", value: "see below" },
];

export default function RightNow() {
  return (
    <section className="px-5 py-16 sm:px-8 md:px-10">
      <div className="mx-auto max-w-md border border-line px-6 py-6">
        <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted">
          right now
        </p>
        <div className="font-mono text-sm leading-loose text-ink">
          {STATUS.map((s, i) => (
            <div key={s.label} className="flex justify-between">
              <span className="text-muted">{s.label}</span>
              <span>
                {s.value}
                {i === STATUS.length - 1 && (
                  <span className="blink-cursor ml-1">▍</span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
