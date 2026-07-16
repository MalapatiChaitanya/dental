export const CLINIC = {
  name: "Mukul Dental Hospital",
  doctor: "Dr. Mukul",
  credentials: "MDS OMFS",
  roles: ["Oral & Maxillofacial Surgeon", "Implantologist", "Assistant Professor"],
  phoneDisplay: "+91 89198 66652",
  phoneTel: "+918919866652",
  whatsapp: "https://wa.me/918919866652",
  whatsappText:
    "https://wa.me/918919866652?text=Hi%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Mukul%20Dental%20Hospital.",
  email: "mukulmotakatla@gmail.com",
  address: {
    lines: [
      "4th Cross Rd",
      "Upkar Layout",
      "Prasanth Extension",
      "Whitefield",
      "Bengaluru",
      "Karnataka 560066",
    ],
    full: "4th Cross Rd, Upkar Layout, Prasanth Extension, Whitefield, Bengaluru, Karnataka 560066",
  },
  geo: { lat: 12.972442, lng: 77.751688 },
  rating: { value: 4.9, count: 312 },
  hours: [
    { day: "Monday – Friday", time: "8:00 AM – 7:00 PM" },
    { day: "Saturday", time: "10:00 AM – 5:00 PM" },
    { day: "Sunday", time: "10:00 AM – 4:00 PM" },
  ],
  mapsEmbed: "https://www.google.com/maps?q=12.972442,77.751688&z=16&output=embed",
  mapsDirections:
    "https://www.google.com/maps/dir/?api=1&destination=Mukul+Dental+Hospital+Whitefield+Bengaluru",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why" },
  { label: "Services", href: "#services" },
  { label: "Journey", href: "#journey" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];
