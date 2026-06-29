import Link from "next/link";
import { CheckCircle, Phone, AlertTriangle } from "lucide-react";

const plans = [
  {
    name: "Essential",
    tag: null,
    price: "Contact for Quote",
    period: "per season",
    desc: "Perfect for smaller properties. Reliable driveway clearing all winter long.",
    features: [
      "Single car driveway",
      "Unlimited storm visits",
      "Walkway clearing",
      "November – April coverage",
    ],
    highlighted: false,
  },
  {
    name: "Standard",
    tag: "Most Popular",
    price: "Contact for Quote",
    period: "per season",
    desc: "Our most popular plan — complete coverage for the average GTA home.",
    features: [
      "Double car driveway",
      "Unlimited storm visits",
      "Walkway & steps clearing",
      "Salting included",
      "November – April coverage",
      "Priority dispatch",
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    tag: null,
    price: "Contact for Quote",
    period: "per season",
    desc: "Full-service coverage for larger properties and homeowners who want everything handled.",
    features: [
      "Large or triple driveway",
      "Unlimited storm visits",
      "Full walkway + steps + paths",
      "Salting every visit",
      "November – April coverage",
      "Priority dispatch",
      "Senior & accessibility support",
    ],
    highlighted: false,
  },
];

const stormService = [
  "Single car driveway — Contact for pricing",
  "Double car driveway — Contact for pricing",
  "Walkway add-on — Contact for pricing",
  "Salting add-on — Contact for pricing",
];

export default function PricingPage() {
  return (
    <>
      <section className="bg-brand-dark text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-slate-300 text-lg">
            No hidden fees. No surprise charges. Lock in your winter coverage with a
            seasonal plan, or book per storm.
          </p>
        </div>
      </section>

      {/* Urgency */}
      <div className="bg-brand-blue text-white py-3 px-4">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-3 text-sm font-semibold">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          Limited seasonal spots available — book early to secure your plan.
        </div>
      </div>

      {/* Seasonal Plans */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-dark mb-3">Seasonal Plans</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Pay once. We handle the rest. Seasonal plans cover November through April
              with unlimited visits after every qualifying snowfall.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 border-2 relative ${
                  plan.highlighted
                    ? "border-brand-green bg-brand-green-tint"
                    : "border-slate-200 bg-white"
                }`}
              >
                {plan.tag && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-green text-white text-xs font-bold px-4 py-1 rounded-full">
                    {plan.tag}
                  </span>
                )}
                <h3 className="text-xl font-bold text-brand-dark mb-1">{plan.name}</h3>
                <p className="text-slate-500 text-sm mb-4">{plan.desc}</p>
                <div className="mb-6">
                  <span className="text-2xl font-bold text-brand-dark">{plan.price}</span>
                  <span className="text-slate-500 text-sm ml-1">/ {plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle className="w-4 h-4 text-brand-green shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center font-bold py-3 rounded-lg transition-colors ${
                    plan.highlighted
                      ? "bg-brand-green hover:bg-brand-green-dark text-white"
                      : "bg-brand-dark hover:bg-slate-800 text-white"
                  }`}
                >
                  Get a Quote
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Storm by storm */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-brand-dark mb-3">
              Storm-by-Storm Service
            </h2>
            <p className="text-slate-500">
              Prefer flexibility? Book us per storm. Subject to availability — seasonal
              clients receive priority.
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            <ul className="space-y-4">
              {stormService.map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle className="w-5 h-5 text-brand-green shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-block bg-brand-dark hover:bg-slate-800 text-white font-bold px-8 py-3 rounded-lg transition-colors"
              >
                Request Storm Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-brand-blue text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Not Sure Which Plan Is Right?</h2>
          <p className="text-white/80 mb-8">
            Call us or send a quote request — we&apos;ll help you choose the best option
            for your property and budget.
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
