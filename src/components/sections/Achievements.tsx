import { Counter } from "@/components/Counter";
import { Reveal } from "@/components/Reveal";

const stats = [
  { end: 10, suffix: "+", label: "Years of Clinical Experience" },
  { end: 3000, suffix: "+", label: "Happy Patients Treated" },
  { end: 2500, suffix: "+", label: "Successful Procedures" },
  { end: 1000, suffix: "+", label: "Annual Patient Visits" },
];

export function Achievements() {
  return (
    <section className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-primary px-6 py-12 shadow-elegant md:px-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary-foreground/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-primary-foreground/10 blur-2xl" />
          <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="text-center">
                <div className="font-mono text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
                  <Counter end={s.end} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm font-medium text-primary-foreground/85">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
