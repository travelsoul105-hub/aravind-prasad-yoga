import Link from "next/link";
import { Instagram, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-forest text-ivory py-14 mt-0">
      <div className="container-site">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 items-start">
          {/* Left */}
          <div>
            <p className="font-cormorant text-xl font-semibold mb-1">
              Dr. Yogacharya Aravind Prasad
            </p>
            <p className="font-inter text-sm text-ivory/70">
              Founder, Samyut Yoga · Mysore, India
            </p>
          </div>

          {/* Centre quote */}
          <div className="text-center">
            <p className="font-cormorant text-base italic text-ivory/80 leading-relaxed">
              &ldquo;Become a sincere student before you become a teacher.
              <br className="hidden sm:block" />
              Live your wisdom before you preach it.&rdquo;
            </p>
          </div>

          {/* Right */}
          <div className="md:text-right flex flex-col gap-2">
            <a
              href="https://samyutyoga.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-inter text-sm text-ivory/80 hover:text-gold transition-colors md:justify-end"
            >
              samyutyoga.com <ExternalLink size={12} />
            </a>
            <a
              href="https://www.instagram.com/yogacharyaaravindprasad"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-inter text-sm text-ivory/80 hover:text-gold transition-colors md:justify-end"
            >
              <Instagram size={13} /> @yogacharyaaravindprasad
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-inter text-xs text-ivory/40">
            &copy; 2025 Dr. Yogacharya Aravind Prasad. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5">
            {[
              { href: "/about", label: "About" },
              { href: "/philosophy", label: "Philosophy" },
              { href: "/contact", label: "Contact" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="font-inter text-xs text-ivory/40 hover:text-ivory/70 transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
