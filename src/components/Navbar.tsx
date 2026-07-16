import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { CLINIC, NAV_LINKS } from "@/lib/clinic";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-md py-2"
          : "border-b border-transparent py-3.5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="flex items-center gap-3" aria-label={CLINIC.name}>
          <span className="grid h-11 w-11 place-items-center rounded-md border border-gold/40 bg-primary text-primary-foreground">
            <ToothMark />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold tracking-tight text-foreground">
              Mukul
            </span>
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-gold-deep">
              Dental Hospital
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-muted-foreground transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:text-foreground hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href="#appointment"
            className="hidden rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary/90 sm:inline-flex"
          >
            Book Appointment
          </a>
          <a
            href={`tel:${CLINIC.phoneTel}`}
            aria-label="Call clinic"
            className="grid h-10 w-10 place-items-center rounded-md border border-border bg-card text-primary sm:hidden"
          >
            <Phone className="h-5 w-5" />
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-md border border-border bg-card lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl px-4 lg:hidden">
          <div className="rounded-md border border-border bg-card p-3 shadow-elegant">
            <div className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#appointment"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-md bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground"
              >
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function ToothMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3c-2 0-3-1-5-1C4 2 3 4 3 7c0 4 1 6 2 9 .6 1.8 1 4 2.4 4 1.2 0 1.3-2 2-3.5.4-.9.8-1.5 2.6-1.5s2.2.6 2.6 1.5c.7 1.5.8 3.5 2 3.5 1.4 0 1.8-2.2 2.4-4 1-3 2-5 2-9 0-3-1-5-4-5-2 0-3 1-5 1z"
        fill="currentColor"
      />
    </svg>
  );
}
