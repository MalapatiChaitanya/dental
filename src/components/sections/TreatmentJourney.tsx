import { MessagesSquare, Stethoscope, ClipboardList, Activity, HeartPulse, CalendarCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const steps = [
  { icon: MessagesSquare, title: "Consultation", text: "We listen to your concerns and understand your goals." },
  { icon: Stethoscope, title: "Diagnosis", text: "Detailed examination and digital imaging for accuracy." },
  { icon: ClipboardList, title: "Treatment Planning", text: "A personalized, transparent plan built around you." },
  { icon: Activity, title: "Procedure", text: "Precise, painless treatment by an expert surgical team." },
  { icon: HeartPulse, title: "Recovery", text: "Guided aftercare for comfortable, smooth healing." },
  { icon: CalendarCheck, title: "Follow-Up Care", text: "Ongoing check-ups to protect your long-term smile." },
];

export function TreatmentJourney() {
  return (
    <section id="journey" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Treatment Journey"
          title={<>Your path to a <span className="text-gradient">healthy smile</span></>}
          subtitle="A clear, reassuring process from first visit to lasting results."
        />

        <div className="relative mt-16">
          <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 6) * 0.08} className="relative">
                <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-card p-5 text-center shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow">
                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-soft">
                    <s.icon className="h-7 w-7" />
                    <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full border border-border bg-card font-mono text-xs font-bold text-primary">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-4 text-sm font-bold">{s.title}</h3>
                  <p className="mt-1.5 text-xs text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
