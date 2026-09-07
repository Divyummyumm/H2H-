import FadeIn from "../components/FadeIn";

const INTERESTS = [
  {
    number: "01",
    name: "Gaming",
    description: "Playing games, probably more than i should.",
  },
  {
    number: "02",
    name: "Streaming",
    description: "Sometimes i put it on YouTube for whoever's watching.",
  },
  {
    number: "03",
    name: "Music",
    description: "Pretty much always got something on in the background.",
  },
  {
    number: "04",
    name: "Sleeping",
    description: "A skill i've fully mastered — mostly by skipping it for games.",
  },
  {
    number: "05",
    name: "Watching UwU Cutie",
    description: "No further explanation needed.",
  },
];

export default function InterestsSection() {
  return (
    <section
      id="into"
      className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      <FadeIn>
        <h2
          className="mb-16 text-center font-black uppercase text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          What Keeps<br className="sm:hidden" /> Me Busy
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {INTERESTS.map((interest, i) => (
          <FadeIn key={interest.number} delay={i * 0.1}>
            <div
              className="flex items-start gap-6 border-t py-8 last:border-b sm:gap-10 sm:py-10 md:py-12"
              style={{ borderColor: "rgba(12, 12, 12, 0.15)" }}
            >
              <span
                className="font-black text-[#0C0C0C]"
                style={{ fontSize: "clamp(3rem, 10vw, 140px)", lineHeight: 1 }}
              >
                {interest.number}
              </span>
              <div className="flex flex-col gap-2 pt-2 sm:gap-3 sm:pt-4">
                <h3
                  className="font-medium uppercase text-[#0C0C0C]"
                  style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}
                >
                  {interest.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#0C0C0C]"
                  style={{ fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)", opacity: 0.6 }}
                >
                  {interest.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
