import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory pt-16">
      <div className="container-site text-center max-w-xl">
        <p className="font-cormorant text-9xl font-semibold text-ivory-dark leading-none mb-6">
          404
        </p>
        <div className="w-12 h-px bg-gold mx-auto mb-6" />
        <h1 className="font-cormorant text-4xl font-semibold text-forest mb-4">
          The Path Doesn&apos;t Exist Here
        </h1>
        <p className="font-inter text-sm text-charcoal/60 leading-relaxed mb-8">
          In yoga, when you lose your way on the mat, the teacher says: come
          back to the breath. On this website, we say: come back to the
          beginning.
        </p>
        <Link href="/" className="btn-primary inline-flex">
          Return Home <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
