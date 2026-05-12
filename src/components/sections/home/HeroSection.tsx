"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="min-h-screen pt-16 flex items-center bg-ivory overflow-hidden">
      <div className="container-site w-full py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text column */}
          <div className="order-2 lg:order-1">
            <motion.p
              className="section-label mb-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Mysore, India &middot; E-RYT 500 &middot; YACEP &middot; Honorary
              Doctorate in Yoga Philosophy
            </motion.p>

            <motion.h1
              className="font-cormorant text-5xl sm:text-6xl lg:text-7xl font-semibold text-forest leading-tight2 mb-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Dr. Yogacharya
              <br />
              Aravind Prasad
            </motion.h1>

            <motion.p
              className="font-cormorant text-2xl sm:text-3xl italic text-terracotta mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              The Alchemist of Mysore
            </motion.p>

            <motion.p
              className="font-cormorant text-xl text-charcoal/70 mb-6 italic"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Weaving the Mystical Science of Yoga for the Modern Mind
            </motion.p>

            <motion.div
              className="w-10 h-px bg-gold mb-6"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              style={{ transformOrigin: "left" }}
            />

            <motion.p
              className="font-inter text-base text-charcoal/75 leading-relaxed max-w-xl mb-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              You might have read many books, downloaded a few meditation apps
              and even attended some weekend retreats. Yet the restlessness
              remains, the questions haunt and confusions disturb — because you
              are yet to connect the dots and get the whole picture. For over 15
              years, Dr. Aravind Prasad has been doing what the wellness world
              rarely dares: teaching yoga not as a fitness class, not as a
              spiritual shortcut, but as a complete science of living. Rooted in
              Vedanta, energised by Tantra, embodied through Patanjali&apos;s
              Raja Yoga — this is the integrated path your fragmented world has
              been waiting for.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
            >
              <a
                href="https://samyutyoga.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Explore Samyut Yoga <ExternalLink size={14} />
              </a>
              <Link href="/about" className="btn-secondary">
                Read the Story <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>

          {/* Image column */}
          <motion.div
            className="order-1 lg:order-2 relative"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none">
              {/* Decorative border */}
              <div className="absolute -top-4 -right-4 w-full h-full border border-gold/30 z-0" />
              <div className="relative z-10 w-full h-full overflow-hidden">
                <Image
                  src="https://singaporereviewmagazine.com/wp-content/uploads/2025/12/THE-ALCHEMIST-OF-MYSORE.jpg"
                  alt="Dr. Yogacharya Aravind Prasad — The Alchemist of Mysore"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Floating credential badge */}
              <div className="absolute -bottom-5 -left-5 bg-forest text-ivory px-5 py-4 z-20">
                <p className="font-inter text-xs text-ivory/60 tracking-widest uppercase mb-0.5">
                  Since
                </p>
                <p className="font-cormorant text-3xl font-semibold">2009</p>
                <p className="font-inter text-xs text-ivory/70">
                  Teaching Worldwide
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
