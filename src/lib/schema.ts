export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Dr. Yogacharya Aravind Prasad",
  jobTitle: "Yoga Teacher, Author, Founder",
  description:
    "Founder of Samyut Yoga, E-RYT 500, Honorary Doctorate in Yoga Philosophy",
  url: "https://aravindprasadyoga.com",
  sameAs: [
    "https://www.instagram.com/yogacharyaaravindprasad",
    "https://www.samyutyoga.com",
    "https://winsaa.org/wiki/Yogacharya_Aravind_Prasad",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mysore",
    addressCountry: "IN",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "S-VYASA University",
    },
    {
      "@type": "EducationalOrganization",
      name: "Veda Vijnana Gurukulam, Bangalore",
    },
  ],
  honorificPrefix: "Dr.",
  honorificSuffix: "E-RYT 500, YACEP",
  knowsLanguage: [
    "Sanskrit",
    "Telugu",
    "Tamil",
    "Kannada",
    "Malayalam",
    "English",
    "Hindi",
  ],
  nationality: "Indian",
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Samyut Yoga",
  url: "https://samyutyoga.com",
  description:
    "Scientific And Mystical Yoga for Universal Transformation. Founded by Dr. Yogacharya Aravind Prasad in Mysore, India.",
  founder: {
    "@type": "Person",
    name: "Dr. Yogacharya Aravind Prasad",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mysore",
    addressCountry: "IN",
  },
  sameAs: ["https://www.instagram.com/yogacharyaaravindprasad"],
};
