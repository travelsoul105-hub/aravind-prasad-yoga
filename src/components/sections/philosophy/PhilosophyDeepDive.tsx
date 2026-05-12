import FadeIn from "@/components/ui/FadeIn";

const pillars = [
  {
    number: "01",
    icon: "🧭",
    title: "Vedanta",
    subtitle: "The Philosophical Compass",
    tag: "The Why · The Map for the Journey",
    accent: "The science of consciousness as it has always been.",
    paragraphs: [
      "We live in a world drowning in information but starving for wisdom. The modern mind has every answer at its fingertips — and has forgotten the most important question: how to truly live well.",
      "Vedanta — the culmination of the Vedic tradition, expressed through the Upanishads and the Bhagavad Gita — is not a religion, a belief system, or a code of conduct. It is a rigorous inquiry into the nature of reality, consciousness, and the self. It asks the questions that no productivity app, therapy session, or achievement milestone can answer: Who am I? What is the nature of suffering? What does it mean to be truly free?",
      "At Samyut Yoga, Vedanta is not taught as philosophy in the Western sense — as a set of ideas to be debated. It is transmitted as a living science of inner psychology. The Bhagavad Gita becomes a masterclass in decision-making under pressure. The Upanishads become a framework for understanding the layers of consciousness that govern your emotional life, your reactive patterns, your deepest yearnings.",
      "When you understand Vedanta, you understand why you suffer. And more importantly, you understand the precise mechanism by which suffering dissolves.",
    ],
  },
  {
    number: "02",
    icon: "⚡",
    title: "Tantra",
    subtitle: "The Psychological Toolkit",
    tag: "The How · The Fuel and Vehicle",
    accent: "The science of energy as it actually moves.",
    paragraphs: [
      "Tantra is perhaps the most misunderstood word in the English-speaking world. Stripped of the sensationalism and the pop-culture distortions — and there are many — what remains is something extraordinary: a complete, empirical science of energy.",
      "Tantra begins with a radical premise: the human being is not a problem to be fixed, but an instrument to be tuned. The passions, the desires, the turbulent emotions that most spiritual traditions seek to suppress — Tantra refuses to suppress them. It asks: what if these very forces could be redirected? What if anger, properly understood and properly channelled, becomes fierce clarity? What if anxiety, at its root, is just misplaced energy — and energy can be moved?",
      "At Samyut Yoga, Tantra shows up as the science of pranayama — breath as the primary instrument of energy regulation. It shows up in mantra — the precise use of sound to restructure the inner field. It shows up in mudra and bandha — the body's own switches, flipped deliberately to alter the flow of prana.",
      "This is not mysticism for its own sake. This is applied science for the nervous system.",
    ],
  },
  {
    number: "03",
    icon: "🛤️",
    title: "Raja Yoga",
    subtitle: "The Embodied Path",
    tag: "The What · The Road to Travel",
    accent: "The science of the body as a doorway to the infinite.",
    paragraphs: [
      "Raja Yoga — the Royal Path — is the integrated system codified by the sage Patanjali in the Yoga Sutras. It encompasses the full spectrum of yogic practice: the ethical foundations of the Yamas and Niyamas, the physical discipline of Asana, the breath science of Pranayama, the sensory withdrawal of Pratyahara, and the increasingly refined states of inner absorption — Dharana, Dhyana, Samadhi.",
      "At Samyut, Raja Yoga is not separated from the other two rivers. A triangle pose is not performed in isolation. It is performed with conscious breath — Tantra in action. It is held with the understanding that the body is not separate from consciousness — Vedanta in motion. The pose stops being exercise. It becomes meditation.",
      "This is the core insight of Samyut Yoga: that every practice, whether physical, breathwork, chanting, or philosophical inquiry, is a portal to the same destination. The destination is not flexibility, not stress reduction, not a Instagram-worthy handstand. The destination is integration — of body, mind, and the field of consciousness that underlies both.",
      "When all three rivers converge — Vedanta providing the map, Tantra providing the fuel, Raja Yoga providing the path — the result is not just transformation. It is the recognition of what you always already were.",
    ],
  },
];

export default function PhilosophyDeepDive() {
  return (
    <section className="py-20 lg:py-28 bg-ivory">
      <div className="container-site">
        {/* Central pull quote */}
        <FadeIn>
          <blockquote className="max-w-3xl mx-auto text-center border-t border-b border-gold/30 py-10 mb-20">
            <p className="font-cormorant text-2xl sm:text-3xl italic text-forest leading-relaxed mb-4">
              &ldquo;We live in a world drowning in information but starving for
              wisdom. The modern mind has every answer at its fingertips — and
              has forgotten the most important question: how to truly live
              well.&rdquo;
            </p>
            <footer className="font-inter text-sm text-charcoal/50">
              — Dr. Yogacharya Aravind Prasad
            </footer>
          </blockquote>
        </FadeIn>

        {/* Three pillars deep-dive */}
        <div className="space-y-20 lg:space-y-28">
          {pillars.map((pillar, i) => (
            <FadeIn key={pillar.title}>
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Number & title */}
                <div
                  className={`lg:col-span-4 ${i % 2 === 1 ? "lg:col-start-9" : ""}`}
                >
                  <p className="font-cormorant text-8xl font-semibold text-ivory-dark leading-none mb-4">
                    {pillar.number}
                  </p>
                  <div className="text-3xl mb-3">{pillar.icon}</div>
                  <div className="w-10 h-px bg-gold mb-4" />
                  <h2 className="font-cormorant text-4xl sm:text-5xl font-semibold text-forest mb-1">
                    {pillar.title}
                  </h2>
                  <p className="font-cormorant text-xl italic text-terracotta mb-2">
                    {pillar.subtitle}
                  </p>
                  <p className="font-inter text-xs tracking-widest uppercase text-charcoal/40 mb-5">
                    {pillar.tag}
                  </p>
                  <p className="font-cormorant text-lg italic text-charcoal/60">
                    {pillar.accent}
                  </p>
                </div>

                {/* Body text */}
                <div
                  className={`lg:col-span-8 space-y-5 ${i % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}
                >
                  {pillar.paragraphs.map((para, j) => (
                    <p
                      key={j}
                      className="font-inter text-base text-charcoal/70 leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
