import type { LucideIcon } from "lucide-react";
import FadeIn from "../components/FadeIn";
import LiveProjectButton from "../components/LiveProjectButton";

export interface ProjectImage {
  src: string;
  /** "cover" fills the tile edge-to-edge (best for photo-like screenshots).
   * "contain" letterboxes the full image on a branded backdrop (best for
   * logos/wordmarks that shouldn't be cropped). Defaults to "cover". */
  fit?: "cover" | "contain";
  /** CSS object-position for cover images, e.g. "top", "50% 20%". */
  position?: string;
  /** Natural pixel size of the source image. When provided, the tile's
   * aspect-ratio is locked to match it exactly, so the full image is shown
   * with no cropping and no letterboxing. */
  width?: number;
  height?: number;
}

export interface ProjectImages {
  hero: ProjectImage | null;
}

export interface Project {
  number: string;
  category: string;
  name: string;
  liveUrl: string;
  ctaLabel?: string;
  accent: string;
  Icon: LucideIcon;
  images: ProjectImages;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

function Tile({
  accent,
  Icon,
  image,
  className = "",
}: {
  accent: string;
  Icon: LucideIcon;
  image?: ProjectImage | null;
  className?: string;
}) {
  const aspectStyle =
    image?.width && image?.height
      ? { aspectRatio: `${image.width} / ${image.height}` }
      : undefined;

  if (image) {
    if (image.fit === "contain") {
      return (
        <div
          className={`relative flex items-center justify-center overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] ${className}`}
          style={{
            background: `radial-gradient(120% 120% at 20% 20%, ${accent}33 0%, #0C0C0C 70%)`,
            border: "1px solid rgba(215, 226, 234, 0.15)",
            ...aspectStyle,
          }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(215,226,234,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(215,226,234,0.4) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <img
            src={image.src}
            alt=""
            className="relative max-h-[62%] max-w-[78%] object-contain"
          />
        </div>
      );
    }

    return (
      <div
        className={`overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] ${className}`}
        style={{ border: "1px solid rgba(215, 226, 234, 0.15)", ...aspectStyle }}
      >
        <img
          src={image.src}
          alt=""
          className="h-full w-full object-cover"
          style={{ objectPosition: image.position ?? "center" }}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px] ${className}`}
      style={{
        background: `radial-gradient(120% 120% at 20% 20%, ${accent}33 0%, #0C0C0C 70%)`,
        border: "1px solid rgba(215, 226, 234, 0.15)",
        ...aspectStyle,
      }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(215,226,234,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(215,226,234,0.4) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <Icon
        className="relative"
        color="#D7E2EA"
        size={48}
        strokeWidth={1.25}
        style={{ opacity: 0.85 }}
      />
    </div>
  );
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <FadeIn
      delay={index * 0.1}
      y={60}
      scale={0.94}
      duration={0.8}
      viewportMargin="-120px"
    >
      <div className="flex w-full flex-col gap-6 rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8">
        {/* Top row */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <span
            className="font-black text-[#D7E2EA]"
            style={{ fontSize: "clamp(3rem, 10vw, 140px)", lineHeight: 1 }}
          >
            {project.number}
          </span>
          <div className="flex flex-1 flex-col gap-1">
            <span className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/60 sm:text-sm">
              {project.category}
            </span>
            <span
              className="font-medium uppercase text-[#D7E2EA]"
              style={{ fontSize: "clamp(1.25rem, 3vw, 2.5rem)" }}
            >
              {project.name}
            </span>
          </div>
          <LiveProjectButton href={project.liveUrl} label={project.ctaLabel} />
        </div>

        {/* Bottom - single hero tile, sized to the image's real aspect
            ratio so the whole shot fits perfectly with no crop. */}
        <div className="w-full">
          <Tile
            accent={project.accent}
            Icon={project.Icon}
            image={project.images.hero}
            className="w-full max-h-[70vh]"
          />
        </div>
      </div>
    </FadeIn>
  );
}
