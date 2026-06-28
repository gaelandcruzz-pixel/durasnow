import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const PHONE = "(905) 782-6332";
const PHONE_HREF = "tel:+19057826332";

const services = [
  { label: "Driveway Snow Removal", href: "/services" },
  { label: "Walkway Clearing", href: "/services" },
  { label: "Salting & Ice Control", href: "/services" },
  { label: "Seasonal Plans", href: "/pricing" },
  { label: "Storm-by-Storm Service", href: "/pricing" },
  { label: "Senior Snow Support", href: "/services" },
];

const areas = [
  "Brampton",
  "Mississauga",
  "Vaughan",
  "Caledon",
  "Toronto",
  "North York",
  "Etobicoke",
];

const duraFamily = [
  { label: "Pest Control & Wildlife Removal", href: "https://www.durapest.ca" },
  { label: "Powerwashing", href: "https://www.durapestpowerwashing.ca" },
  { label: "Junk Removal", href: "https://www.durapestjunkremoval.ca" },
];

// Dark variant — white text, white inner ring, dark fill
function DuraSnowOval() {
  return (
    <svg viewBox="0 0 280 90" className="w-52 h-auto" aria-label="DuraSnow">
      <ellipse
        cx="140" cy="45" rx="133" ry="41"
        fill="none" stroke="#0ea5e9" strokeWidth="6"
      />
      <ellipse
        cx="140" cy="45" rx="121" ry="29"
        fill="none" stroke="#ffffff" strokeWidth="3.5"
      />
      <ellipse cx="140" cy="45" rx="117" ry="25" fill="#0f172a" />
      <text
        x="140" y="54"
        textAnchor="middle"
        fontFamily="Inter, Arial, sans-serif"
        fontWeight="800"
        fontSize="28"
        fill="#ffffff"
        letterSpacing="-0.5"
      >
        DuraSnow
      </text>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="mb-5">
            <DuraSnowOval />
          </div>
          <p className="text-sm leading-relaxed mb-4">
            Professional residential snow removal across the GTA. Seasonal plans,
            storm service, and salting — all handled so you don&apos;t have to.
          </p>
          <p className="text-xs text-slate-500">
            Part of the{" "}
            <span className="text-slate-400 font-medium">Dura Group</span> family
            of home service brands.
          </p>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Services
          </h3>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  className="text-sm hover:text-white transition-colors"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Areas */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Service Areas
          </h3>
          <ul className="space-y-2">
            {areas.map((a) => (
              <li key={a}>
                <Link
                  href="/service-areas"
                  className="text-sm hover:text-white transition-colors"
                >
                  {a}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact + Dura Group */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
            Contact
          </h3>
          <ul className="space-y-3 mb-8">
            <li className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-brand-blue shrink-0" />
              <a href={PHONE_HREF} className="hover:text-white transition-colors">
                {PHONE}
              </a>
            </li>
            <li className="flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4 text-brand-blue shrink-0" />
              <a href="mailto:info@durasnow.ca" className="hover:text-white transition-colors">
                info@durasnow.ca
              </a>
            </li>
            <li className="flex items-start gap-2 text-sm">
              <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
              <span>Brampton, ON — Serving the GTA</span>
            </li>
          </ul>

          <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
            Dura Group
          </h3>
          <ul className="space-y-2">
            {duraFamily.map((d) => (
              <li key={d.label}>
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-white transition-colors"
                >
                  {d.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} DuraSnow. All rights reserved.</span>
          <span>Licensed & Insured in Ontario · Part of the Dura Group Family</span>
        </div>
      </div>
    </footer>
  );
}
