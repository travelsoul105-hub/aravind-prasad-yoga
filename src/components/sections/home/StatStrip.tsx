"use client";

import { motion } from "framer-motion";

const stats = [
  { number: "2,000+", label: "Yoga Teachers Trained Worldwide" },
  { number: "80+", label: "Countries Reached" },
  { number: "15+", label: "Years of Dedicated Service" },
  { number: "7", label: "Languages Spoken" },
];

export default function StatStrip() {
  return (
    <section className="bg-forest py-12">
      <div className="container-site">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <p className="font-cormorant text-4xl sm:text-5xl font-semibold text-gold mb-2">
                {stat.number}
              </p>
              <p className="font-inter text-xs text-ivory/60 tracking-wide uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
