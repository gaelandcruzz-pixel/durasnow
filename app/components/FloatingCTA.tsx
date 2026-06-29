"use client";

import { Phone } from "lucide-react";

export default function FloatingCTA() {
  return (
    <a
      href="tel:+19057826332"
      className="fixed bottom-6 right-6 z-50 bg-brand-green hover:bg-brand-green-dark text-white font-bold px-5 py-4 rounded-full shadow-2xl flex items-center gap-2 transition-all hover:scale-105 md:hidden"
      aria-label="Call Now"
    >
      <Phone className="w-5 h-5" />
      <span className="text-sm">Call Now</span>
    </a>
  );
}
