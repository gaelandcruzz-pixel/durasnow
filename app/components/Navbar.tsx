"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

const PHONE = "(905) 782-6332";
const PHONE_HREF = "tel:+19057826332";

const sisterBrands = [
  { label: "Pest Control & Wildlife Removal", href: "https://www.durapest.ca" },
  { label: "Powerwashing", href: "https://www.durawash.ca" },
  { label: "Junk Removal", href: "https://www.durajunk.ca" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// viewBox 280×90 → at w-40 (160px wide) height = 160*(90/280) = 51px → fits 64px navbar
function DuraSnowOval({ dark = false }: { dark?: boolean }) {
  return (
    <svg viewBox="0 0 280 90" className="w-40 h-auto" aria-label="DuraSnow">
      {/* Outer ring — brand blue */}
      <ellipse
        cx="140" cy="45" rx="133" ry="41"
        fill="none" stroke="#0ea5e9" strokeWidth="6"
      />
      {/* Inner ring — contrasts with background */}
      <ellipse
        cx="140" cy="45" rx="121" ry="29"
        fill="none"
        stroke={dark ? "#ffffff" : "#0f172a"}
        strokeWidth="3.5"
      />
      {/* Fill */}
      <ellipse
        cx="140" cy="45" rx="117" ry="25"
        fill={dark ? "#0f172a" : "#ffffff"}
      />
      {/* Text */}
      <text
        x="140" y="54"
        textAnchor="middle"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="28"
        fill={dark ? "#ffffff" : "#0f172a"}
        letterSpacing="-0.5"
      >
        DuraSnow
      </text>
    </svg>
  );
}

export { DuraSnowOval };

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar — Dura Group family */}
      <div className="bg-black border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 py-1.5">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
              <span className="text-brand-blue text-xs font-bold uppercase tracking-wider flex-shrink-0">
                Part of the Dura Group Family
              </span>
              <span className="text-white/20 text-xs flex-shrink-0">|</span>
              {sisterBrands.map((b) => (
                <a
                  key={b.label}
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white text-xs flex-shrink-0 transition-colors"
                >
                  {b.label}
                </a>
              ))}
              <span className="text-white/20 text-xs flex-shrink-0">|</span>
              <span className="text-brand-blue text-xs font-semibold flex-shrink-0">
                Snow Removal
              </span>
            </div>
            <a
              href={PHONE_HREF}
              className="hidden sm:flex items-center gap-1.5 text-white/70 hover:text-white text-xs font-medium flex-shrink-0 transition-colors"
            >
              <Phone className="w-3 h-3" />
              {PHONE}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav — white */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0" aria-label="DuraSnow home">
              <img src="/logos/durasnow.png" alt="DuraSnow" className="h-11 w-auto" />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-slate-600 hover:text-brand-dark text-sm font-medium transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-1.5 text-slate-600 hover:text-brand-dark text-sm font-medium transition-colors"
              >
                <Phone className="w-4 h-4" />
                {PHONE}
              </a>
              <Link
                href="/contact"
                className="bg-brand-dark hover:bg-slate-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Get a Free Quote
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-slate-700 p-1"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-slate-100 px-4 py-4 flex flex-col gap-3 bg-white">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-slate-700 hover:text-brand-dark font-medium py-1"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            <div className="border-t border-slate-100 pt-3 flex flex-col gap-3">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-2 text-slate-600 font-medium text-sm"
              >
                <Phone className="w-4 h-4" />
                {PHONE}
              </a>
              <Link
                href="/contact"
                className="bg-brand-dark text-white font-semibold px-4 py-3 rounded-lg text-center"
                onClick={() => setOpen(false)}
              >
                Get a Free Quote
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
