import WordReveal from "../components/WordReveal";

const ABOUT_TEXT =
  "I'm mostly here for the games. I stream sometimes on YouTube, mess around with ideas until something works, and keep music running in the background pretty much all day. Half the things I build exist because I wanted to know if I could, not because anyone asked for them.";

export default function About() {
  return (
    <section id="about" className="px-5 py-28 sm:px-8 sm:py-36 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_2.4fr] md:gap-16">
        <h2 className="font-display text-3xl font-medium lowercase text-ink md:sticky md:top-32 md:self-start md:text-4xl">
          about
        </h2>

        <div className="flex flex-col gap-10">
          <WordReveal
            text={ABOUT_TEXT}
            className="max-w-[62ch] text-xl leading-relaxed text-ink sm:text-2xl md:text-[1.9rem]"
          />
          <p className="text-sm text-muted">
            gaming, streaming, music, building things, breaking things
          </p>
        </div>
      </div>
    </section>
  );
}
