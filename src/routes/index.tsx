import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/Navbar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { Achievements } from "@/components/sections/Achievements";
import { About } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Services } from "@/components/sections/Services";
import { TreatmentJourney } from "@/components/sections/TreatmentJourney";
import { AdvancedCare } from "@/components/sections/AdvancedCare";
import { Gallery } from "@/components/sections/Gallery";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { Emergency } from "@/components/sections/Emergency";
import { Appointment } from "@/components/sections/Appointment";
import { FAQ, FAQS } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

const TITLE = "Mukul Dental Hospital | Dental Implants & Oral Surgery in Whitefield, Bengaluru";
const DESCRIPTION =
  "Advanced dental care, dental implants, braces & oral surgery by Dr. Mukul, MDS OMFS in Whitefield, Bengaluru. Painless treatments, modern technology & expert specialist care. Book your appointment today.";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["Dentist", "MedicalOrganization", "LocalBusiness"],
  name: "Mukul Dental Hospital",
  image: "/og-image.jpg",
  "@id": "https://mukuldentalhospital.com",
  url: "https://mukuldentalhospital.com",
  telephone: "+918919866652",
  email: "mukulmotakatla@gmail.com",
  priceRange: "₹₹",
  medicalSpecialty: ["Dentistry", "Oral and Maxillofacial Surgery", "Implant Dentistry"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "4th Cross Rd, Upkar Layout, Prasanth Extension, Whitefield",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560066",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 12.972442, longitude: 77.751688 },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "312" },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "19:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "16:00" },
  ],
  founder: {
    "@type": "Physician",
    name: "Dr. Mukul",
    medicalSpecialty: "Oral and Maxillofacial Surgery",
    jobTitle: "Oral & Maxillofacial Surgeon, Implantologist, Assistant Professor",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "/#services" },
    { "@type": "ListItem", position: 3, name: "Book Appointment", item: "/#appointment" },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "dental hospital Whitefield, dental hospital Bengaluru, dental implants Bangalore, oral surgeon, maxillofacial surgery, braces Invisalign, painless dentist, Dr Mukul",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/og-image.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(localBusinessSchema) },
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Achievements />
        <About />
        <WhyChooseUs />
        <Services />
        <TreatmentJourney />
        <AdvancedCare />
        <Gallery />
        <GoogleReviews />
        <Emergency />
        <Appointment />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Toaster position="top-center" richColors />
    </>
  );
}
