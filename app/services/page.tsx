import Link from "next/link";
import { CheckCircle, Phone } from "lucide-react";

const services = [
  {
    icon: "🚜",
    title: "Residential Driveway Snow Removal",
    desc: "Our crew clears your driveway after every significant snowfall — single car, double car, or large lane. We push snow to the edges, keeping your property clean and accessible.",
    includes: [
      "Full driveway clearing",
      "Snow pushed to property edge",
      "Service after every qualifying storm",
      "Available on seasonal or per-storm basis",
    ],
  },
  {
    icon: "🚶",
    title: "Walkway Clearing",
    desc: "Slippery front walkways and steps are a serious hazard. We clear all paths to your front door and any additional walkways on your property.",
    includes: [
      "Front walkway and steps",
      "Side and back paths (if applicable)",
      "Safe foot traffic access guaranteed",
    ],
  },
  {
    icon: "🧂",
    title: "Salting & Ice Control",
    desc: "After clearing, we apply professional-grade ice melt to driveways, walkways, and steps to prevent re-freezing and keep surfaces safe.",
    includes: [
      "Professional ice melt product",
      "Applied to driveway and walkways",
      "Safe for concrete and interlock",
      "Pet-safe options available",
    ],
  },
  {
    icon: "📋",
    title: "Seasonal Snow Removal Plans",
    desc: "Our most popular option. Pay once for the full winter season and we handle everything — no calls to make, no tracking snowfall amounts. We show up, you stay warm.",
    includes: [
      "Unlimited service calls all season",
      "November through April coverage",
      "Driveway + walkway + salting included",
      "Priority dispatch after storms",
      "No per-visit charges",
    ],
  },
  {
    icon: "⛈️",
    title: "Storm-by-Storm Service",
    desc: "Prefer flexibility? Book us on a per-storm basis. Great for homeowners who want professional service without a full-season commitment.",
    includes: [
      "Book as needed",
      "No seasonal contract required",
      "Same professional service standard",
      "Subject to availability",
    ],
  },
  {
    icon: "🏠",
    title: "Senior & Homeowner Snow Support",
    desc: "We offer priority service and compassionate support for seniors and homeowners who need reliable, trustworthy snow removal they can count on every winter.",
    includes: [
      "Priority scheduling",
      "Reliable, consistent crew",
      "Optional wellness check-in",
      "Flexible payment options",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-brand-dark text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Our Snow Removal Services</h1>
          <p className="text-slate-300 text-lg">
            Every service DuraSnow offers — built for GTA homeowners who need reliable,
            professional winter coverage.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto space-y-10">
          {services.map((s) => (
            <div key={s.title} className="border border-slate-200 rounded-2xl p-8 hover:border-brand-green transition-colors">
              <span className="text-4xl mb-4 block">{s.icon}</span>
              <h2 className="text-2xl font-bold text-brand-dark mb-3">{s.title}</h2>
              <p className="text-slate-500 leading-relaxed mb-6">{s.desc}</p>
              <ul className="space-y-2">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle className="w-4 h-4 text-brand-green shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 bg-brand-blue text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-white/80 mb-8">
            Request a free quote or call us to discuss the right plan for your property.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-brand-green-dark font-bold px-8 py-4 rounded-lg hover:bg-brand-tint transition-colors"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+19057826332"
              className="flex items-center justify-center gap-2 border-2 border-white text-white font-bold px-8 py-4 rounded-lg hover:bg-brand-blue-dark transition-colors"
            >
              <Phone className="w-5 h-5" />
              (905) 782-6332
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
