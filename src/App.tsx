import { CirclePlay, MessageCircle } from "lucide-react";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import InterestsSection from "./sections/InterestsSection";
import ProjectsSection from "./sections/ProjectsSection";
import MusicSection from "./sections/MusicSection";
import FadeIn from "./components/FadeIn";

const LINKS = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@Head2Head143",
    Icon: CirclePlay,
  },
  {
    label: "Discord",
    href: "https://discord.gg/v5bAPtnGYZ",
    Icon: MessageCircle,
  },
];

function ContactFooter() {
  return (
    <footer
      id="contact"
      className="flex flex-col items-center gap-8 bg-[#0C0C0C] px-5 pb-16 pt-4 text-center sm:px-8 md:px-10"
    >
      <FadeIn>
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: "clamp(2rem, 8vw, 90px)" }}
        >
          Find Me Around
        </h2>
      </FadeIn>
      <FadeIn delay={0.1}>
        <p
          className="max-w-md text-[#D7E2EA]/70"
          style={{ fontSize: "clamp(0.9rem, 1.6vw, 1.1rem)" }}
        >
          Quiet in person, most active on Discord. Drop a message there, or
          catch the streams and uploads on YouTube.
        </p>
      </FadeIn>
      <FadeIn delay={0.2}>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {LINKS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/40 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:text-sm"
            >
              <Icon size={16} />
              {label}
            </a>
          ))}
        </div>
      </FadeIn>
      <p className="pt-6 text-xs uppercase tracking-widest text-[#D7E2EA]/30">
        Head2Head · {new Date().getFullYear()}
      </p>
    </footer>
  );
}

function App() {
  return (
    <div className="bg-[#0C0C0C]" style={{ overflowX: "clip" }}>
      <HeroSection />
      <AboutSection />
      <InterestsSection />
      <ProjectsSection />
      <MusicSection />
      <ContactFooter />
    </div>
  );
}

export default App;
