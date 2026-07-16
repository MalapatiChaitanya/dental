import { Phone, MessageCircle, Siren } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CLINIC } from "@/lib/clinic";

export function Emergency() {
  return (
    <section className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-destructive/30 bg-card p-8 shadow-elegant md:p-12">
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-destructive/10 to-transparent" />
            <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-destructive/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-destructive">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-destructive text-destructive-foreground animate-pulse-ring">
                    <Siren className="h-4 w-4" />
                  </span>
                  24/7 Emergency
                </span>
                <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">Need Emergency Dental Care?</h2>
                <p className="mt-3 text-muted-foreground">
                  Experiencing sudden tooth pain or dental injury? Contact us immediately for quick and effective
                  emergency treatment.
                </p>
                <a
                  href={`tel:${CLINIC.phoneTel}`}
                  className="mt-4 inline-block font-display text-2xl font-extrabold text-gradient"
                >
                  {CLINIC.phoneDisplay}
                </a>
              </div>
              <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto lg:flex-col">
                <a
                  href={`tel:${CLINIC.phoneTel}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-destructive px-7 py-3.5 text-sm font-semibold text-destructive-foreground shadow-soft transition-transform hover:scale-[1.03]"
                >
                  <Phone className="h-4.5 w-4.5" /> Call Now
                </a>
                <a
                  href={CLINIC.whatsappText}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold transition-colors hover:bg-secondary"
                >
                  <MessageCircle className="h-4.5 w-4.5 text-primary" /> WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
