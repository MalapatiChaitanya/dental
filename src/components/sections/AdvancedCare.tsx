import { Check, Cpu, HeartHandshake } from "lucide-react";
import treatment from "@/assets/gallery-treatment.jpg";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const highlights = [
  { icon: HeartHandshake, text: "Painless and patient-friendly treatments" },
  { icon: Cpu, text: "Advanced equipment and modern techniques" },
  { icon: Check, text: "Personalized care for every patient" },
];

export function AdvancedCare() {
  return (
    <section className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-[2rem] border border-border shadow-elegant">
              <img
                src={treatment}
                alt="Advanced dental treatment room with modern equipment"
                width={1024}
                height={768}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Advanced Care"
              title={<>Advanced Dental Procedures &amp; <span className="text-gradient">High-Quality Care</span></>}
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty text-muted-foreground">
                At Mukul Dental Hospital, we follow modern dental procedures with a focus on safety, comfort, and
                precision. Our expert team uses advanced technology to provide painless treatments and long-lasting
                results, ensuring every patient receives the highest quality care experience.
              </p>
            </Reveal>
            <ul className="mt-7 space-y-3">
              {highlights.map((h, i) => (
                <Reveal as="li" key={h.text} delay={0.05 * i}>
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 shadow-soft">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
                      <h.icon className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-semibold">{h.text}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
