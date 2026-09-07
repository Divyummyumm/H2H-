export default function Music() {
  return (
    <section id="music" className="px-5 py-24 sm:px-8 md:px-10">
      <div className="mx-auto max-w-md">
        <h2 className="font-display mb-8 text-3xl font-medium lowercase text-ink md:text-4xl">
          on repeat
        </h2>

        <div className="flex items-center gap-4 border border-line p-4">
          <div
            className="h-16 w-16 shrink-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(239,237,232,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(239,237,232,0.08) 1px, transparent 1px)",
              backgroundSize: "8px 8px",
            }}
          />
          <div className="flex-1">
            <p className="text-sm text-ink">—</p>
            <p className="text-xs text-muted">nothing playing right now</p>
          </div>
          <div className="flex items-end gap-[3px]" aria-hidden="true">
            <span className="h-3 w-[3px] bg-ink/25" />
            <span className="h-5 w-[3px] bg-ink/25" />
            <span className="h-2 w-[3px] bg-ink/25" />
          </div>
        </div>

        <a
          href="https://open.spotify.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-xs uppercase tracking-[0.2em] text-muted transition-colors duration-200 hover:text-ink"
        >
          spotify not connected yet
        </a>
      </div>
    </section>
  );
}
