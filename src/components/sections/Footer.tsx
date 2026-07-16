import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, MessageCircle } from "lucide-react";
import { CLINIC, NAV_LINKS } from "@/lib/clinic";

const services = [
  "Dental Implants",
  "Braces & Invisalign",
  "Teeth Whitening",
  "Gum Care Treatment",
  "Oral Surgery",
  "Scaling & Polishing",
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <a href="#home" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3c-2 0-3-1-5-1C4 2 3 4 3 7c0 4 1 6 2 9 .6 1.8 1 4 2.4 4 1.2 0 1.3-2 2-3.5.4-.9.8-1.5 2.6-1.5s2.2.6 2.6 1.5c.7 1.5.8 3.5 2 3.5 1.4 0 1.8-2.2 2.4-4 1-3 2-5 2-9 0-3-1-5-4-5-2 0-3 1-5 1z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-bold">Mukul</span>
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Dental Hospital
              </span>
            </span>
          </a>
          <p className="mt-4 text-sm text-muted-foreground">
            Advanced dental care &amp; oral surgery delivered with precision, safety, and compassion by{" "}
            {CLINIC.doctor}, {CLINIC.credentials}.
          </p>
          <div className="mt-5 flex gap-2.5">
            {[Facebook, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social media"
                className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-gradient-primary hover:text-primary-foreground"
              >
                <Icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Services</h3>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s}>
                <a href="#services" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Contact</h3>
          <ul className="mt-4 space-y-3.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-primary" />
              <span>{CLINIC.address.full}</span>
            </li>
            <li>
              <a href={`tel:${CLINIC.phoneTel}`} className="flex items-center gap-2.5 transition-colors hover:text-primary">
                <Phone className="h-4.5 w-4.5 shrink-0 text-primary" /> {CLINIC.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${CLINIC.email}`} className="flex items-center gap-2.5 transition-colors hover:text-primary">
                <Mail className="h-4.5 w-4.5 shrink-0 text-primary" /> {CLINIC.email}
              </a>
            </li>
            <li>
              <a
                href={CLINIC.whatsappText}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-primary"
              >
                <MessageCircle className="h-4.5 w-4.5 shrink-0 text-primary" /> WhatsApp Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Mukul Dental Hospital. All rights reserved.</p>
          <p>{CLINIC.roles.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
