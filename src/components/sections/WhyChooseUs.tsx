import { Stethoscope, Microscope, HeartPulse, UserRound, ShieldCheck, Anchor, Siren } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const features = [
  {
    icon: Stethoscope,
    title: "Oral & Maxillofacial Expertise",
    text: "Specialist surgical care for complex oral, dental, and facial conditions.",
  },
  {
    icon: Anchor,
    title: "Implantology Expertise",
    text: "Precise, long-lasting dental implants that look and feel completely natural.",
  },
  {
    icon: HeartPulse,
    title: "Painless Treatment Techniques",
    text: "Gentle, anxiety-free care using the latest painless treatment protocols.",
  },
  {
    icon: Microscope,
    title: "Advanced Technology",
    text: "Modern diagnostic and treatment equipment for accurate, predictable results.",
  },
  {
    icon: UserRound,
    title: "Patient-Centered Care",
    text: "Treatment plans tailored to your unique needs, comfort, and goals.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Hygienic Environment",
    text: "Strict sterilization standards for a clean, safe clinical experience.",
  },
  {
    icon: Siren,
    title: "Emergency Dental Support",
    text: "Rapid response for sudden tooth pain, swelling, or dental injuries.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={<>A premium standard of <span className="text-gradient">dental care</span></>}
          subtitle="Everything we do is built around your safety, comfort, and a confident smile."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08}>
              <article className="group h-full rounded-2xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary text-primary transition-colors duration-300 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                  <f.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
