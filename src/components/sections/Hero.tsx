import { motion } from "framer-motion";
import { Phone, Calendar, MessageCircle, Star } from "lucide-react";
import doctorHero from "@/assets/doctor-hero.jpg";
import { CLINIC } from "@/lib/clinic";

const credentials = ["MDS — Oral & Maxillofacial Surgeon", "Implantologist", "Assistant Professor"];

const stats = [
  { value: "3000+", label: "Patients Treated" },
  { value: "10+", label: "Years of Practice" },
  { value: "4.9", label: "Patient Rating" },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-hero-gradient pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left — editorial copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow flex items-center gap-3"
          >
            <span className="h-px w-8 bg-gold" />
            {CLINIC.doctor}, {CLINIC.credentials}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05 }}
            className="mt-6 text-balance font-display text-4xl leading-[1.12] text-foreground sm:text-5xl lg:text-6xl"
          >
            Precision oral surgery &amp;{" "}
            <span className="italic text-gold">implant dentistry</span>, with care that puts you first.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            A modern dental and maxillofacial centre in Whitefield, Bengaluru — combining advanced
            surgical expertise with calm, compassionate, painless treatment.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#appointment"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary/90"
            >
              <Calendar className="h-4.5 w-4.5" /> Book Appointment
            </a>
            <a
              href={`tel:${CLINIC.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-md border border-foreground/20 px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold-deep"
            >
              <Phone className="h-4.5 w-4.5" /> Call Clinic
            </a>
            <a
              href={CLINIC.whatsappText}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-foreground/20 px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold-deep"
            >
              <MessageCircle className="h-4.5 w-4.5" /> WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 grid max-w-lg grid-cols-3 divide-x divide-border border-y border-border"
          >
            {stats.map((s) => (
              <div key={s.label} className="px-3 py-4 text-center first:pl-0 sm:text-left">
                <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-[0.72rem] font-medium uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — framed editorial portrait */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          {/* gold offset frame */}
          <div className="absolute -right-3 -top-3 hidden h-full w-full rounded-md border border-gold/60 lg:block" />

          <div className="relative overflow-hidden rounded-md border border-border bg-card shadow-elegant">
            <img
              src={doctorHero}
              alt="Dr. Mukul, Oral & Maxillofacial Surgeon at Mukul Dental Hospital"
              width={1024}
              height={1280}
              fetchPriority="high"
              className="aspect-[4/5] h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 via-navy/30 to-transparent p-6">
              <div className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-2 font-display text-lg font-bold text-background">{CLINIC.doctor}</p>
              <p className="text-xs font-medium text-background/80">
                Implantologist &middot; Assistant Professor
              </p>
            </div>
          </div>

          {/* credential pills as a vertical editorial list */}
          <ul className="mt-6 space-y-2">
            {credentials.map((c) => (
              <li key={c} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
