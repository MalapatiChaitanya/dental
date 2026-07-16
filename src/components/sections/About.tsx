import { GraduationCap, Stethoscope, Syringe, BadgeCheck } from "lucide-react";
import doctorAbout from "@/assets/doctor-about.jpg";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const highlights = [
  { icon: GraduationCap, label: "MDS OMFS" },
  { icon: Syringe, label: "Implantologist" },
  { icon: Stethoscope, label: "Assistant Professor" },
  { icon: BadgeCheck, label: "Advanced Dental Care Specialist" },
];

const timeline = [
  { year: "Education", text: "Master of Dental Surgery (MDS) in Oral & Maxillofacial Surgery" },
  { year: "Specialisation", text: "Dental implants, oral surgery & comprehensive dental treatments" },
  { year: "Academia", text: "Assistant Professor — mentoring the next generation of surgeons" },
  { year: "Today", text: "Delivering precise, painless, patient-first care in Whitefield, Bengaluru" },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-border shadow-elegant">
              <img
                src={doctorAbout}
                alt="Dr. Mukul consulting a patient in a modern dental clinic"
                width={1024}
                height={1200}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-2 gap-3 sm:left-10 sm:right-auto sm:w-72">
              {highlights.map((h) => (
                <div key={h.label} className="glass flex items-center gap-2 rounded-xl px-3 py-2.5 shadow-soft">
                  <h.icon className="h-4.5 w-4.5 shrink-0 text-primary" />
                  <span className="text-[0.72rem] font-semibold leading-tight">{h.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="About the Doctor"
              title={<>Meet <span className="text-gradient">Dr. Mukul</span></>}
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-pretty text-muted-foreground">
                Dr. Mukul is an Oral &amp; Maxillofacial Surgeon and Implantologist dedicated to providing advanced
                dental care with precision, safety, and compassion. With deep experience in oral surgery, dental
                implants, and comprehensive dental treatments, he focuses on delivering long-lasting oral health and
                confident smiles through modern techniques and personalized care.
              </p>
            </Reveal>

            <ol className="mt-8 space-y-5 border-l-2 border-border pl-6">
              {timeline.map((item, i) => (
                <Reveal as="li" key={item.year} delay={0.05 * i} className="relative">
                  <span className="absolute -left-[1.92rem] top-1 grid h-4 w-4 place-items-center rounded-full bg-gradient-primary ring-4 ring-background" />
                  <p className="font-display text-sm font-bold text-primary">{item.year}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{item.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
