import { MapPin, Phone, Mail, MessageCircle, Navigation, Clock } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CLINIC } from "@/lib/clinic";

export function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Contact"
          title={<>Visit <span className="text-gradient">Mukul Dental Hospital</span></>}
          subtitle="We're conveniently located in Whitefield, Bengaluru and ready to welcome you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal className="space-y-4">
            <InfoCard icon={MapPin} title="Address">
              {CLINIC.address.lines.join(", ")}
            </InfoCard>
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard icon={Phone} title="Phone" href={`tel:${CLINIC.phoneTel}`}>
                {CLINIC.phoneDisplay}
              </InfoCard>
              <InfoCard icon={Mail} title="Email" href={`mailto:${CLINIC.email}`}>
                {CLINIC.email}
              </InfoCard>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
                  <Clock className="h-5 w-5" />
                </span>
                <span className="text-sm font-bold">Opening Hours</span>
              </div>
              <ul className="mt-3 space-y-2">
                {CLINIC.hours.map((h) => (
                  <li key={h.day} className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{h.day}</span>
                    <span className="font-semibold text-foreground">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${CLINIC.phoneTel}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
              >
                <Phone className="h-4.5 w-4.5" /> Call
              </a>
              <a
                href={CLINIC.whatsappText}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
              >
                <MessageCircle className="h-4.5 w-4.5 text-primary" /> WhatsApp
              </a>
              <a
                href={CLINIC.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition-colors hover:bg-secondary"
              >
                <Navigation className="h-4.5 w-4.5 text-primary" /> Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[2rem] border border-border shadow-elegant">
              <iframe
                title="Mukul Dental Hospital location map"
                src={CLINIC.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full lg:h-full"
                style={{ border: 0, minHeight: "20rem" }}
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  title,
  href,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  href?: string;
  children: React.ReactNode;
}) {
  const Inner = (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:shadow-glow">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
        <Icon className="h-5.5 w-5.5" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">{title}</span>
        <span className="mt-1 block text-sm font-semibold text-foreground">{children}</span>
      </span>
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {Inner}
    </a>
  ) : (
    Inner
  );
}
