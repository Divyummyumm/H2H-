const LINKS = [
  { label: "YouTube", href: "https://www.youtube.com/@Head2Head143" },
  { label: "Discord", href: "https://discord.com/users/736782324783513602" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="flex flex-col items-start justify-between gap-16 px-5 py-28 sm:px-8 md:px-10 md:py-40"
    >
      <h2 className="font-display text-[14vw] font-extrabold uppercase leading-[0.85] tracking-tight sm:text-[10vw] md:text-[8vw]">
        Say hi.
      </h2>

      <div className="flex w-full flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
        <ul className="flex flex-col gap-3">
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-transparent text-lg text-ink transition-colors duration-200 hover:border-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          head2head — {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
}
