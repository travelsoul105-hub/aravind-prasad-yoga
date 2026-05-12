"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PageHeroProps {
  label?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  dark?: boolean;
}

export default function PageHero({
  label,
  title,
  subtitle,
  children,
  dark = false,
}: PageHeroProps) {
  return (
    <section
      className={`pt-32 pb-16 lg:pt-40 lg:pb-20 text-center ${
        dark ? "bg-forest text-ivory" : "bg-ivory"
      }`}
    >
      <div className="container-site max-w-4xl">
        {label && (
          <motion.p
            className={`section-label mb-4 ${dark ? "text-gold" : ""}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {label}
          </motion.p>
        )}
        <motion.h1
          className={`font-cormorant text-5xl sm:text-6xl lg:text-7xl font-semibold leading-tight2 mb-3 ${
            dark ? "text-ivory" : "text-forest"
          }`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className={`font-cormorant text-2xl italic mb-2 ${
              dark ? "text-gold/80" : "text-terracotta"
            }`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
