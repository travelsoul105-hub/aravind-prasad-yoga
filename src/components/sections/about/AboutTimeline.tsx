"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const timelineItems = [
  {
    period: "1990s",
    title: "The Courtyard Gurukulam",
    summary: "Where the Sacred Became Air",
    body: "Long before yoga mats and teacher training certificates, there was a courtyard. A grandmother who spoke in Puranas. A grandfather who chanted at dawn. For young Aravind, spirituality was never a weekend workshop — it was the air he breathed, the stories that put him to sleep, the rituals that greeted each morning. The sacred was not separate from life. It was life. This early immersion planted the seeds of a worldview that no university could give and no crisis could fully uproot.",
  },
  {
    period: "Early 2000s",
    title: "Six Years Amidst Ancient Walls",
    summary: "Veda Vijnana Gurukulam, Bangalore",
    body: "At an age when most young people are discovering pop culture, Aravind entered a residential Gurukulam — one of the few remaining in India where the ancient model of living with one's teacher is preserved in its integrity. For six years, he immersed himself in Sanskrit, Vedantic philosophy, Tantra Shastra, and the inner sciences of yoga. This was not academic study. It was a complete reprogramming of how the human being relates to existence. He sat at the feet of masters. He lived the texts. He breathed the tradition.",
  },
  {
    period: "Mid-2000s",
    title: "Ancient Wisdom, Modern Evidence",
    summary: "S-VYASA University",
    body: "To bridge the gap between tradition and contemporary understanding, Aravind pursued a B.Sc and later an M.Sc in Yogic Science at S-VYASA University — India's premier institution for integrating yoga with modern science. His research on the neurophysiological effects of Gayatri Mantra chanting and his development of the Yogic Personality Analysis model are testament to a rare mind: one equally at home in the Upanishads and in empirical inquiry. Here, the mystic met the scientist. Samyut Yoga is the child of that meeting.",
  },
  {
    period: "2009–2012",
    title: "The World as Classroom",
    summary: "Guyana & Indonesia",
    body: "When the Indian diaspora in Guyana needed a bridge to their ancestral culture, Aravind answered. As Head of Department for Indian Culture, he spent years in South America — teaching, translating the profundity of Indic philosophy for communities that had maintained tradition across centuries and oceans. From the Caribbean, he traveled to Indonesia, discovering that the roots of Indic wisdom had spread far beyond the subcontinent. Every classroom taught him the same thing: the yearning for meaning is universal. Only the language differs.",
  },
  {
    period: "2012–2021",
    title: "Building, Teaching — and Letting Go",
    summary: "Samyak Yoga, Mysore",
    body: "Back in Mysore, Aravind co-founded Samyak Yoga, which grew into one of India's most respected yoga institutions, welcoming thousands of international students annually. He developed and led programs that took students across the globe — from Kashmir retreats to Bali intensives. And then he watched something he had helped build begin to drift. The yoga industry, with its certifications and Instagram aesthetics, began to commodify the very sacred he had spent decades protecting. The moment of reckoning came quietly. He chose integrity over institution.",
  },
  {
    period: "2021–Present",
    title: "Into the Silence — Then, Samyut",
    summary: "The Birth of Samyut Yoga",
    body: "The world locked down. Aravind went inward. In the silence of the pandemic years, he returned to his sadhana with a ferocity that only a man with nothing left to prove can muster. And from that silence, Samyut Yoga was born. Not as a school. Not as a brand. But as a distillation — of six years in a Gurukulam, of a decade teaching across continents, of every wound that had been transformed into wisdom. Samyut means 'well unified.' And it is exactly that: a complete, integrated offering of the science of yoga for the modern seeker.",
  },
];

export default function AboutTimeline() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-28 bg-ivory">
      <div className="container-site max-w-4xl">
        <div className="space-y-2">
          {timelineItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="border border-ivory-dark bg-ivory overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-start justify-between gap-4 p-6 lg:p-8 text-left group"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-6">
                    <span className="font-cormorant text-lg font-medium text-gold shrink-0 min-w-[80px]">
                      {item.period}
                    </span>
                    <div>
                      <p className="font-cormorant text-2xl sm:text-3xl font-semibold text-forest group-hover:text-terracotta transition-colors">
                        {item.title}
                      </p>
                      <p className="font-inter text-sm text-charcoal/50 mt-0.5">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0 mt-1"
                  >
                    <ChevronDown size={18} className="text-charcoal/40" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 lg:px-8 pb-8 pl-6 lg:pl-8">
                        <div className="pl-0 lg:pl-[140px]">
                          <div className="w-8 h-px bg-gold mb-5" />
                          <p className="font-inter text-base text-charcoal/70 leading-relaxed">
                            {item.body}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
