import FadeIn from "../components/FadeIn";
import AnimatedText from "../components/AnimatedText";
import ContactButton from "../components/ContactButton";

const ABOUT_TEXT =
  "I spend most of my time gaming, and sometimes i stream it on YouTube. When i'm not playing something, I'm probably Sleepinggg happened that way. Music's basically always on in the background. I keep to myself more than i talk, but i always enjoy to help other anytime !!";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center gap-16 px-5 py-20 sm:gap-20 sm:px-8 md:gap-24 md:px-10"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          About me
        </h2>
      </FadeIn>

      <AnimatedText
        text={ABOUT_TEXT}
        className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
        style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
      />

      <ContactButton href="#contact" />
    </section>
  );
}
