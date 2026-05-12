import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { personSchema, organizationSchema } from "@/lib/schema";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aravindprasadyoga.com"),
  title: {
    default:
      "Dr. Yogacharya Aravind Prasad | The Alchemist of Mysore | Samyut Yoga",
    template: "%s | Dr. Yogacharya Aravind Prasad",
  },
  description:
    "Dr. Yogacharya Aravind Prasad — E-RYT 500 Yoga Teacher, Founder of Samyut Yoga, Mysore. Teaching the integrated science of Vedanta, Tantra & Raja Yoga to 2000+ teachers across 80 countries.",
  keywords: [
    "Yogacharya Aravind Prasad",
    "Samyut Yoga",
    "Yoga Teacher Training Mysore",
    "Vedanta",
    "Tantra",
    "Raja Yoga",
    "E-RYT 500",
    "Yoga Philosophy",
    "The Alchemist of Mysore",
    "Yoga Retreat India",
  ],
  authors: [{ name: "Dr. Yogacharya Aravind Prasad" }],
  creator: "Dr. Yogacharya Aravind Prasad",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aravindprasadyoga.com",
    siteName: "Dr. Yogacharya Aravind Prasad",
    title:
      "Dr. Yogacharya Aravind Prasad | The Alchemist of Mysore | Samyut Yoga",
    description:
      "E-RYT 500 Yoga Teacher, Founder of Samyut Yoga, Mysore. Teaching the integrated science of Vedanta, Tantra & Raja Yoga to 2000+ teachers across 80 countries.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Yogacharya Aravind Prasad — The Alchemist of Mysore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Dr. Yogacharya Aravind Prasad | The Alchemist of Mysore | Samyut Yoga",
    description:
      "E-RYT 500 Yoga Teacher, Founder of Samyut Yoga, Mysore. Teaching the integrated science of Vedanta, Tantra & Raja Yoga to 2000+ teachers across 80 countries.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://aravindprasadyoga.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
