import FadeIn from "@/components/ui/FadeIn";

const languages = [
  { name: "Samskritam", script: "संस्कृतम्" },
  { name: "Telugu", script: "తెలుగు" },
  { name: "Tamil", script: "தமிழ்" },
  { name: "Kannada", script: "ಕನ್ನಡ" },
  { name: "Malayalam", script: "മലയാളം" },
  { name: "English", script: "English" },
  { name: "Hindi", script: "हिन्दी" },
];

export default function LanguagesSection() {
  return (
    <section className="py-16 lg:py-20 bg-ivory-dark">
      <div className="container-site">
        <FadeIn>
          <p className="section-label text-center mb-10">
            Languages of the Heart
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="bg-ivory px-6 py-4 text-center min-w-[100px]"
              >
                <p className="font-cormorant text-2xl text-forest mb-1">
                  {lang.script}
                </p>
                <p className="font-inter text-xs text-charcoal/50 tracking-wide uppercase">
                  {lang.name}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
