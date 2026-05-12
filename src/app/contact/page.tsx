import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/sections/contact/ContactForm";
import ContactInfo from "@/components/sections/contact/ContactInfo";

export const metadata: Metadata = {
  title: "Contact | Get in Touch With Dr. Aravind Prasad",
  description:
    "Reach out to Dr. Yogacharya Aravind Prasad for Teacher Training enquiries, retreat bookings, corporate workshops, media features, or international collaborations.",
  alternates: {
    canonical: "https://aravindprasadyoga.com/contact",
  },
  openGraph: {
    title: "Contact Dr. Yogacharya Aravind Prasad",
    description:
      "For Teacher Training, retreats, corporate workshops, media, or collaborations — let's begin the conversation.",
    url: "https://aravindprasadyoga.com/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Get in Touch"
        title="Let's Begin the Conversation"
      >
        <p className="font-inter text-base text-charcoal/70 leading-relaxed max-w-2xl mx-auto mt-6">
          For Teacher Training enquiries, retreat bookings, corporate workshop
          requests, media features, or international collaborations, reach out
          directly.
        </p>
      </PageHero>

      <section className="py-20 lg:py-28 bg-ivory">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
