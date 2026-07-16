import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { CLINIC } from "@/lib/clinic";

export const REVIEWS = [
  {
    name: "Priya Nair",
    text: "Dr. Mukul is incredibly skilled and reassuring. My dental implant procedure was completely painless and the results look amazing. Highly recommend!",
    initials: "PN",
  },
  {
    name: "Arjun Reddy",
    text: "Best dental experience I've had. The clinic is spotless, modern, and the staff genuinely care. My wisdom tooth surgery was smooth and stress-free.",
    initials: "AR",
  },
  {
    name: "Sneha Iyer",
    text: "I was very anxious about braces, but the team made the whole journey comfortable. Professional, friendly, and truly patient-first care.",
    initials: "SI",
  },
  {
    name: "Rahul Verma",
    text: "Came in with severe tooth pain and was treated immediately. Dr. Mukul explained everything clearly. Excellent emergency dental support.",
    initials: "RV",
  },
  {
    name: "Meera Krishnan",
    text: "Outstanding oral surgery care. Precise, gentle, and the follow-up was thorough. The whole family now visits Mukul Dental Hospital.",
    initials: "MK",
  },
];

const googleReviewsUrl =
  "https://www.google.com/maps/search/?api=1&query=Mukul+Dental+Hospital+Whitefield+Bengaluru";

function Stars({ className = "" }: { className?: string }) {
  return (
    <span className={`flex gap-0.5 ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-star text-star" />
      ))}
    </span>
  );
}

export function GoogleReviews() {
  const [index, setIndex] = useState(0);
  const count = REVIEWS.length;

  const go = useCallback((dir: number) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % count), 6000);
    return () => clearInterval(id);
  }, [count]);

  const review = REVIEWS[index];

  return (
    <section id="reviews" className="bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Google Reviews"
          title={<>Loved by our <span className="text-gradient">patients</span></>}
          subtitle="Real experiences from people who trust us with their smiles."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal>
            <div className="rounded-[2rem] border border-border bg-card p-8 text-center shadow-elegant">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold text-muted-foreground">
                <GoogleG /> Google Rating
              </div>
              <p className="mt-5 font-mono text-6xl font-bold text-foreground">{CLINIC.rating.value}</p>
              <Stars className="mt-3 justify-center" />
              <p className="mt-3 text-sm text-muted-foreground">
                Based on {CLINIC.rating.count}+ verified Google reviews
              </p>
              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-[1.03]"
              >
                View Reviews on Google <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative rounded-[2rem] border border-border bg-card p-8 shadow-elegant sm:p-10">
              <span className="absolute right-8 top-6 font-display text-7xl leading-none text-primary/15" aria-hidden="true">
                &rdquo;
              </span>
              <div className="min-h-44">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Stars />
                    <blockquote className="mt-4 text-pretty text-base text-foreground sm:text-lg">
                      {review.text}
                    </blockquote>
                    <div className="mt-6 flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-primary font-semibold text-primary-foreground">
                        {review.initials}
                      </span>
                      <div>
                        <p className="text-sm font-bold">{review.name}</p>
                        <p className="text-xs text-muted-foreground">Verified Google review</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex gap-2">
                  {REVIEWS.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Show review ${i + 1}`}
                      onClick={() => setIndex(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === index ? "w-6 bg-primary" : "w-2 bg-border"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous review"
                    onClick={() => go(-1)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-secondary"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next review"
                    onClick={() => go(1)}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:bg-secondary"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function GoogleG() {
  return (
    <svg width="14" height="14" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18c-.44-1.32-.69-2.73-.69-4.18s.25-2.86.69-4.18v-5.7H4.34A21.99 21.99 0 0 0 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}
