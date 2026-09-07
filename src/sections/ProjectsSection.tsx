import { CirclePlay, LayoutDashboard } from "lucide-react";
import FadeIn from "../components/FadeIn";
import ProjectCard, { type Project } from "./ProjectCard";

// Drop real screenshots in /public/projects/ and reference them here.
// Each project has a single hero tile, locked to the screenshot's real
// width/height so the whole image fits perfectly with no cropping.
// fit: "cover" crops to fill (photos/screenshots), "contain" shows the
// whole image on a branded backdrop (logos/wordmarks). Leave hero null
// to keep the placeholder pattern for that tile.
const PROJECTS: Project[] = [
  {
    number: "01",
    category: "Streaming Tool · Built By Me",
    name: "Streamcraft",
    liveUrl: "https://streamcraft.h2hlovetits.in/",
    ctaLabel: "Live Project",
    accent: "#7621B0",
    Icon: LayoutDashboard,
    images: {
      hero: {
        src: "/projects/streamcraft-landing.png",
        width: 1215,
        height: 927,
      },
    },
  },
  {
    number: "02",
    category: "Still trying to make it but unlucky T-T",
    name: "Head2Head",
    liveUrl: "https://www.youtube.com/@Head2Head143",
    ctaLabel: "Watch",
    accent: "#B600A8",
    Icon: CirclePlay,
    images: {
      hero: {
        src: "/projects/head2head-channel.png",
        width: 1502,
        height: 683,
      },
    },
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="stuff"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-32 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn>
        <h2
          className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          Stuff I&apos;ve Made
        </h2>
      </FadeIn>

      <div className="mx-auto flex max-w-5xl flex-col gap-8 sm:gap-10">
        {PROJECTS.map((project, i) => (
          <ProjectCard key={project.number} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
