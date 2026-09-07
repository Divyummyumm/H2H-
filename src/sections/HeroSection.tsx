import FadeIn from "../components/FadeIn";
import ContactButton from "../components/ContactButton";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Into", href: "#into" },
  { label: "Stuff", href: "#stuff" },
  { label: "Music", href: "#music" },
  { label: "Contact", href: "#contact" },
];

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex h-screen flex-col justify-between"
      style={{ overflowX: "clip" }}
    >
      {/* Nav */}
      <FadeIn as="nav" delay={0} y={-20} className="relative z-20">
        <ul className="flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>

      {/* Heading */}
      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40} duration={0.8}>
          <h1 className="hero-heading mt-6 w-full whitespace-nowrap text-[9vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[9.5vw] md:-mt-5 md:text-[10vw] lg:text-[11vw]">
            hi, i&apos;m head2head
          </h1>
        </FadeIn>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 flex items-end justify-between pb-7 px-6 md:px-10 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[160px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            a gamer who streams sometimes, builds random things, and always has music on
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton href="#contact" />
        </FadeIn>
      </div>
    </section>
  );
}
