import { MessageCircle } from "lucide-react";
import { CLINIC } from "@/lib/clinic";

export function FloatingWhatsApp() {
  return (
    <a
      href={CLINIC.whatsappText}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-transform hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40" />
    </a>
  );
}
