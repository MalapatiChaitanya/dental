import {
  Sparkles,
  Droplets,
  Smile,
  Syringe,
  Wand2,
  ShieldPlus,
  Anchor,
  AlignHorizontalDistributeCenter,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const services = [
  { icon: Sparkles, title: "Teeth Whitening", text: "Brighten your smile with safe and effective whitening treatments." },
  { icon: Droplets, title: "Teeth Cleaning", text: "Professional cleaning to maintain healthy teeth and gums." },
  { icon: AlignHorizontalDistributeCenter, title: "Braces & Invisalign", text: "Modern orthodontic solutions for perfectly aligned teeth." },
  { icon: Wand2, title: "Scaling & Polishing", text: "Professional tartar removal and oral hygiene improvement." },
  { icon: ShieldPlus, title: "Gum Care Treatment", text: "Effective treatment for healthy and strong gums." },
  { icon: Anchor, title: "Dental Implants", text: "Permanent and natural-looking replacement for missing teeth." },
  { icon: Syringe, title: "Painless Anesthesia", text: "Stress-free and comfortable treatment experience." },
  { icon: Smile, title: "Tooth Braces", text: "Customized orthodontic solutions for smile correction." },
];

export function Services() {
  return (
    <section id="services" className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Our Services"
          title={<>Comprehensive <span className="text-gradient">dental treatments</span></>}
          subtitle="From routine care to advanced oral surgery — all under one roof."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.06}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-primary/10 blur-xl transition-opacity duration-300 group-hover:opacity-100 opacity-0" />
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-soft">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-base font-bold">{s.title}</h3>
                <p className="mt-1.5 flex-1 text-sm text-muted-foreground">{s.text}</p>
                <a
                  href="#appointment"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-2.5"
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
