import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Phone, MessageCircle, CalendarCheck, Clock, CheckCircle2, Ticket, RotateCcw } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CLINIC } from "@/lib/clinic";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  mobile: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{7,16}$/, "Enter a valid mobile number"),
  email: z.string().trim().email("Enter a valid email").max(120),
  treatment: z.string().min(1, "Select a treatment"),
  date: z.string().min(1, "Choose a preferred date"),
  message: z.string().trim().max(600).optional().or(z.literal("")),
});

type FormValues = z.infer<typeof schema>;

type TicketData = {
  ref: string;
  name: string;
  treatment: string;
  date: string;
  mobile: string;
  email: string;
  message: string;
};

const treatments = [
  "Dental Implants",
  "Braces & Invisalign",
  "Teeth Whitening",
  "Teeth Cleaning",
  "Scaling & Polishing",
  "Gum Care Treatment",
  "Oral Surgery",
  "General Consultation",
];

const inputClass =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30";

function makeRef() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MDH-${ymd}-${rand}`;
}

export function Appointment() {
  const [submitting, setSubmitting] = useState(false);
  const [ticket, setTicket] = useState<TicketData | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    setTicket({
      ref: makeRef(),
      name: data.name,
      treatment: data.treatment,
      date: data.date,
      mobile: data.mobile,
      email: data.email,
      message: data.message || "",
    });
    toast.success("Appointment request confirmed!", {
      description: "Your appointment ticket has been generated.",
    });
    reset();
  };

  const whatsappFollowUp = (t: TicketData) =>
    `${CLINIC.whatsapp}?text=${encodeURIComponent(
      `Hi Mukul Dental Hospital, I have a booking.\nRef: ${t.ref}\nName: ${t.name}\nTreatment: ${t.treatment}\nPreferred date: ${t.date}\nMobile: ${t.mobile}`,
    )}`;

  return (
    <section id="appointment" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Appointment"
          title={<>Book your <span className="text-gradient">visit</span></>}
          subtitle="Schedule an appointment in seconds — we'll confirm your slot quickly."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            {ticket ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-elegant"
              >
                <div className="flex items-center gap-3 bg-gradient-primary px-6 py-5 text-primary-foreground sm:px-8">
                  <CheckCircle2 className="h-7 w-7" />
                  <div>
                    <h3 className="text-lg font-extrabold">Appointment Confirmed</h3>
                    <p className="text-sm text-primary-foreground/85">We'll call you shortly to finalize your slot.</p>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-primary/40 bg-secondary/40 p-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                        <Ticket className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Reference Number
                        </p>
                        <p className="font-mono text-lg font-bold text-foreground">{ticket.ref}</p>
                      </div>
                    </div>
                  </div>

                  <dl className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                    <TicketRow label="Name" value={ticket.name} />
                    <TicketRow label="Treatment" value={ticket.treatment} />
                    <TicketRow label="Preferred Date" value={ticket.date} />
                    <TicketRow label="Mobile" value={ticket.mobile} />
                  </dl>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={whatsappFollowUp(ticket)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02]"
                    >
                      <MessageCircle className="h-4.5 w-4.5" /> Confirm on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setTicket(null)}
                      className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-secondary"
                    >
                      <RotateCcw className="h-4.5 w-4.5 text-primary" /> Book Another
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="rounded-[2rem] border border-border bg-card p-6 shadow-elegant sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name" htmlFor="ap-name" error={errors.name?.message}>
                    <input id="ap-name" className={inputClass} placeholder="Your name" {...register("name")} />
                  </Field>
                  <Field label="Phone Number" htmlFor="ap-mobile" error={errors.mobile?.message}>
                    <input id="ap-mobile" className={inputClass} placeholder="+91 ..." inputMode="tel" {...register("mobile")} />
                  </Field>
                  <Field label="Email" htmlFor="ap-email" error={errors.email?.message}>
                    <input id="ap-email" className={inputClass} placeholder="you@email.com" type="email" {...register("email")} />
                  </Field>
                  <Field label="Treatment Type" htmlFor="ap-treatment" error={errors.treatment?.message}>
                    <select id="ap-treatment" className={inputClass} defaultValue="" {...register("treatment")}>
                      <option value="" disabled>
                        Select treatment
                      </option>
                      {treatments.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Preferred Date" htmlFor="ap-date" error={errors.date?.message}>
                    <input id="ap-date" className={inputClass} type="date" {...register("date")} />
                  </Field>
                  <Field label="Message" htmlFor="ap-message" error={errors.message?.message} full>
                    <textarea
                      id="ap-message"
                      className={`${inputClass} min-h-24 resize-y`}
                      placeholder="Tell us about your concern (optional)"
                      {...register("message")}
                    />
                  </Field>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.02] disabled:opacity-70"
                  >
                    <CalendarCheck className="h-4.5 w-4.5" />
                    {submitting ? "Booking..." : "Book Appointment"}
                  </button>
                  <a
                    href={`tel:${CLINIC.phoneTel}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-secondary"
                  >
                    <Phone className="h-4.5 w-4.5 text-primary" /> Call Clinic
                  </a>
                  <a
                    href={CLINIC.whatsappText}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-secondary"
                  >
                    <MessageCircle className="h-4.5 w-4.5 text-primary" /> WhatsApp Clinic
                  </a>
                </div>
              </form>
            )}
          </Reveal>

          <Reveal delay={0.1} className="flex">
            <div className="flex w-full flex-col rounded-[2rem] bg-gradient-primary p-7 text-primary-foreground shadow-elegant">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-foreground/15">
                <Clock className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-2xl font-extrabold">Opening Hours</h3>
              <p className="mt-1 text-sm text-primary-foreground/80">We're here when you need us.</p>
              <ul className="mt-6 space-y-3">
                {CLINIC.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between gap-3 rounded-xl bg-primary-foreground/10 px-4 py-3"
                  >
                    <span className="text-sm font-semibold">{h.day}</span>
                    <span className="text-sm font-medium text-primary-foreground/90">{h.time}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6">
                <p className="text-xs uppercase tracking-wider text-primary-foreground/70">Call us anytime</p>
                <a href={`tel:${CLINIC.phoneTel}`} className="font-display text-xl font-extrabold">
                  {CLINIC.phoneDisplay}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TicketRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-sm font-semibold text-foreground">{value}</dd>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
  full,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <span className="text-sm font-semibold">{label}</span>
      {children}
      {error && <span className="text-xs font-medium text-destructive">{error}</span>}
    </label>
  );
}
