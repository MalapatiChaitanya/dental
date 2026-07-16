import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import clinic from "@/assets/gallery-clinic.jpg";
import treatment from "@/assets/gallery-treatment.jpg";
import care from "@/assets/gallery-care.jpg";
import implant from "@/assets/gallery-implant.jpg";
import { SectionHeading } from "@/components/SectionHeading";

type Cat = "Clinic" | "Treatments" | "Patient Care" | "Oral Surgery" | "Dental Implants" | "Before & After";

const items: { src: string; alt: string; cat: Cat; tall?: boolean }[] = [
  { src: clinic, alt: "Modern dental clinic reception", cat: "Clinic" },
  { src: care, alt: "Compassionate patient care", cat: "Patient Care", tall: true },
  { src: treatment, alt: "Advanced dental treatment room", cat: "Treatments" },
  { src: implant, alt: "Dental implant procedure model", cat: "Dental Implants" },
  { src: treatment, alt: "Oral surgery equipment and operatory", cat: "Oral Surgery", tall: true },
  { src: implant, alt: "Smile restored after dental implant", cat: "Before & After" },
  { src: clinic, alt: "Comfortable clinic interior", cat: "Clinic" },
  { src: care, alt: "Patient consultation and smile result", cat: "Before & After" },
  { src: implant, alt: "Dental implant close up", cat: "Dental Implants" },
  { src: treatment, alt: "Hygienic, well-equipped treatment bay", cat: "Treatments" },
];

const filters = [
  "All",
  "Clinic",
  "Treatments",
  "Patient Care",
  "Oral Surgery",
  "Dental Implants",
  "Before & After",
] as const;

export function Gallery() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const visible = active === "All" ? items : items.filter((i) => i.cat === active);

  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeading
          eyebrow="Our Gallery"
          title="Our Gallery"
          subtitle="Explore our clinic, treatments, and patient care experience."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                active === f
                  ? "bg-gradient-primary text-primary-foreground shadow-soft"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <motion.button
                layout
                key={`${item.alt}-${i}`}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightbox(item.src)}
                className="group block w-full overflow-hidden rounded-2xl border border-border shadow-soft"
              >
                <span className="relative block">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                      item.tall ? "aspect-3/4" : "aspect-4/3"
                    }`}
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold opacity-0 transition-opacity group-hover:opacity-100">
                    {item.cat}
                  </span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[60] grid place-items-center bg-foreground/80 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              aria-label="Close gallery"
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-card text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightbox}
              alt="Gallery preview"
              className="max-h-[85vh] max-w-full rounded-2xl shadow-elegant"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
