import { useEffect, useState } from "react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "stuff", label: "Stuff" },
  { id: "stream", label: "Stream" },
  { id: "music", label: "Music" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));

    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav
      className="fixed top-0 z-50 flex w-full items-center justify-between px-6 py-5 transition-colors duration-300 md:px-10 md:py-6"
      style={{
        background: scrolled ? "rgba(6, 6, 6, 0.72)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
      }}
    >
      <a
        href="#top"
        className="font-display flex items-center gap-2 text-lg font-semibold tracking-tight"
      >
        <img
          src="data:image/png;base64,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"
          alt="Head2Head skull logo"
          width={28}
          height={28}
          className="h-7 w-7 shrink-0 object-contain"
        />
        Head2Head
      </a>
      <ul className="flex items-center gap-5 sm:gap-8">
        {LINKS.map((link) => (
          <li key={link.id} className="relative">
            <a
              href={`#${link.id}`}
              className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink transition-opacity duration-200 sm:text-xs"
              style={{ opacity: active === link.id ? 1 : 0.5 }}
            >
              {link.label}
            </a>
            <span
              className="absolute -bottom-2 left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full transition-opacity duration-300"
              style={{
                background: "linear-gradient(90deg, #D946A8, #4C7CF0)",
                opacity: active === link.id ? 1 : 0,
              }}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
