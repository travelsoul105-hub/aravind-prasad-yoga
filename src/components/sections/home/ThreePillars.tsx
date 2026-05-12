import FadeIn from "@/components/ui/FadeIn";

const pillars = [
  {
    icon: "🧭",
    title: "Vedanta",
    subtitle: "The Philosophical Compass",
    tag: "The Why · The Map for the Journey",
    body: "In an age of moral relativism and existential anxiety, Vedanta is not theology — it is the ultimate manual for living. At Samyut, the Upanishads and Bhagavad Gita become a living session on Indic Psychology and Life Management.",
  },
  {
    icon: "⚡",
    title: "Tantra",
    subtitle: "The Psychological Toolkit",
    tag: "The How · The Fuel and Vehicle",
    body: "Stripped of every sensationalist distortion, Tantra at Samyut is a masterful science of energy transformation. It teaches you to convert panic into presence, anxiety into awareness, scattered mental noise into directed inner force.",
  },
  {
    icon: "🛤️",
    title: "Raja Yoga",
    subtitle: "The Embodied Path",
    tag: "The What · The Road to Travel",
    body: "A triangle pose, performed with conscious breath rooted in Tantra and an attitude of inner offering rooted in Vedanta, stops being a mere physical exercise. It becomes a moving meditation — a living unification of body, mind, and breath.",
  },
];

export default function ThreePillars() {
  return (
    <section className="py-24 lg:py-32 bg-ivory-dark">
      <div className="container-site">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold text-forest leading-tight2 mb-6">
              Three Ancient Rivers.
              <br className="hidden sm:block" /> One Luminous Current.
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="font-inter text-base text-charcoal/70 leading-relaxed">
              Samyut Yoga draws from three unbroken rivers of Indic wisdom —
              each one addressing a dimension of the human experience that the
              others cannot reach alone.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, i) => (
            <FadeIn key={pillar.title} delay={i * 0.12}>
              <div className="bg-ivory p-8 lg:p-10 h-full flex flex-col group hover:shadow-sm transition-shadow duration-300">
                <div className="text-3xl mb-5">{pillar.icon}</div>
                <div className="w-8 h-px bg-gold mb-5" />
                <h3 className="font-cormorant text-3xl font-semibold text-forest mb-1">
                  {pillar.title}
                </h3>
                <p className="font-cormorant text-lg italic text-terracotta mb-2">
                  {pillar.subtitle}
                </p>
                <p className="font-inter text-xs tracking-widest uppercase text-charcoal/40 mb-5">
                  {pillar.tag}
                </p>
                <p className="font-inter text-sm text-charcoal/70 leading-relaxed mt-auto">
                  {pillar.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
