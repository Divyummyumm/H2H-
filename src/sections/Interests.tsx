import { useState } from "react";

const ITEMS = [
  {
    number: "01",
    name: "Gaming",
    description: "Playing games and probably spending too much time doing it.",
  },
  {
    number: "02",
    name: "Streaming",
    description: "Gaming and hanging out on YouTube.",
  },
  {
    number: "03",
    name: "Building stuff",
    description:
      "Making websites, tools and random experiments when an idea gets stuck in my head.",
  },
  {
    number: "04",
    name: "Music",
    description: "Listening to music constantly.",
  },
];

export default function Interests() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="px-5 py-20 sm:px-8 md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display mb-10 text-3xl font-medium lowercase text-ink md:mb-14 md:text-4xl">
          things i do
        </h2>

        <div className="border-t border-line">
          {ITEMS.map((item) => (
            <div
              key={item.number}
              onMouseEnter={() => setHovered(item.number)}
              onMouseLeave={() => setHovered(null)}
              className="flex items-baseline gap-6 border-b border-line px-1 py-7 transition-colors duration-300 sm:gap-10 md:py-9"
              style={{
                background:
                  hovered === item.number ? "rgba(239,237,232,0.03)" : "transparent",
              }}
            >
              <span
                className="font-display text-2xl text-muted transition-transform duration-300 sm:text-3xl"
                style={{
                  transform:
                    hovered === item.number ? "translateX(6px)" : "translateX(0)",
                }}
              >
                {item.number}
              </span>
              <div className="flex flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                <h3 className="font-display text-xl font-medium text-ink sm:text-2xl md:text-3xl">
                  {item.name}
                </h3>
                <p
                  className="max-w-md text-sm text-muted transition-opacity duration-300 sm:text-base"
                  style={{ opacity: hovered === item.number ? 1 : 0.55 }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
