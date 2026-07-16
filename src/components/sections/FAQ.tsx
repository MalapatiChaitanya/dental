import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

export const FAQS = [
  {
    q: "Is dental treatment painful?",
    a: "We use advanced anesthesia and modern painless techniques to ensure a comfortable and stress-free treatment experience.",
  },
  {
    q: "How long do dental implants last?",
    a: "With proper care and regular check-ups, dental implants can last for decades — often a lifetime. We use high-quality implant systems for long-lasting, natural-looking results.",
  },
  {
    q: "How often should I visit the dentist?",
    a: "We recommend a professional cleaning and check-up every six months to maintain healthy teeth and gums and to catch any issues early.",
  },
  {
    q: "Do you offer emergency dental care?",
    a: "Yes. If you experience sudden tooth pain, swelling, or a dental injury, call us immediately and we will arrange prompt emergency treatment.",
  },
  {
    q: "Are braces and Invisalign suitable for adults?",
    a: "Absolutely. Modern orthodontic solutions, including clear aligners, are designed for patients of all ages to achieve perfectly aligned teeth discreetly.",
  },
  {
    q: "How do I book an appointment?",
    a: "You can book instantly using our online appointment form, call the clinic directly, or reach us on WhatsApp — whichever is most convenient for you.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before your visit."
        />
        <Reveal delay={0.1} className="mt-10">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem
                key={f.q}
                value={`item-${i}`}
                className="rounded-2xl border border-border bg-card px-5 shadow-soft"
              >
                <AccordionTrigger className="text-left text-base font-bold hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
