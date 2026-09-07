import FadeIn from "../components/FadeIn";

// Swap this for your own playlist/track/album/artist link whenever you want —
// grab the share link from Spotify and paste the ID here in embed form.
// Defaults to Spotify's own Top 50.
const SPOTIFY_EMBED_SRC =
  "https://open.spotify.com/embed/playlist/4EsMTf4MRJhX6GIgNbZE14?utm_source=generator&theme=0";

export default function MusicSection() {
  return (
    <section
      id="music"
      className="flex flex-col items-center gap-14 bg-[#0C0C0C] px-5 py-24 sm:gap-16 sm:px-8 sm:py-32 md:px-10"
    >
      <FadeIn>
        <h2
          className="hero-heading text-center font-black uppercase leading-none tracking-tight"
          style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
        >
          On Repeat
        </h2>
      </FadeIn>

      <FadeIn delay={0.1} className="w-full max-w-md">
        <div className="overflow-hidden rounded-[28px] border-2 border-[#D7E2EA]">
          <iframe
            title="Spotify player"
            src={SPOTIFY_EMBED_SRC}
            width="100%"
            height="352"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </FadeIn>
    </section>
  );
}
