import FadeIn from "@/components/ui/FadeIn";

const testimonials = [
  {
    quote:
      "I wanted to learn yoga from a traditional teacher with a real lineage. Yogacharya Aravind Prasad was exactly that. The experience was a profound self-transformation — nothing like what the fitness world calls yoga.",
    author: "International Yoga Practitioner",
    initials: "YP",
  },
  {
    quote:
      "I attended pranayama sessions during the spiritual retreat in Kashmir. Transformative is not a strong enough word. His expertise in yogic philosophy and breathwork is extraordinary.",
    author: "Retreat Participant, Kashmir",
    initials: "RP",
  },
  {
    quote:
      "Time with Aravind Sir helped me see life in its most simple, luminous form. He doesn't just teach yoga — he shows you a way of being. I left not just a better teacher, but a clearer human.",
    author: "Samyut Yoga Graduate",
    initials: "SG",
  },
];

function StarRating() {
  return (
    <div className="flex gap-1 mb-5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="text-gold text-base">
          ★
        </span>
      ))}
    </div>
  );
}

function Avatar({ initials }: { initials: string }) {
  return (
    <div className="w-14 h-14 rounded-full bg-ivory-dark border border-gold/20 flex items-center justify-center mb-5 shrink-0">
      <span className="font-cormorant text-lg font-semibold text-charcoal/60">
        {initials}
      </span>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-ivory-dark">
      <div className="container-site">
        <div className="text-center mb-16">
          <FadeIn>
            <p className="section-label mb-4">Student Voices</p>
            <h2 className="font-cormorant text-4xl sm:text-5xl font-semibold text-forest leading-tight2">
              What Transformation Sounds Like
            </h2>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <FadeIn key={i} delay={i * 0.12}>
              <div className="bg-ivory p-8 h-full flex flex-col">
                <Avatar initials={t.initials} />
                <StarRating />
                <p className="font-cormorant text-xl italic text-charcoal leading-relaxed mb-6 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="w-8 h-px bg-gold mb-4" />
                <p className="font-inter text-xs text-charcoal/50 tracking-wide uppercase">
                  {t.author}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
