import Link from "next/link";
import {
  Phone,
  Shield,
  Clock,
  Star,
  CheckCircle,
  MapPin,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import QuoteForm from "./components/QuoteForm";
import FloatingCTA from "./components/FloatingCTA";

const services = [
  {
    icon: "🚜",
    title: "Driveway Snow Removal",
    desc: "Fast, reliable driveway clearing after every significant snowfall. Wake up to a clear driveway.",
  },
  {
    icon: "🚶",
    title: "Walkway Clearing",
    desc: "Safe, slip-free walkways and front steps cleared every time we visit.",
  },
  {
    icon: "🧂",
    title: "Salting & Ice Control",
    desc: "Professional ice melt application to keep your surfaces safe all winter long.",
  },
  {
    icon: "📋",
    title: "Seasonal Plans",
    desc: "One flat rate for the full winter season. No surprises, no extra calls — just coverage.",
  },
  {
    icon: "⛈️",
    title: "Storm-by-Storm Service",
    desc: "Prefer to call us when you need us? We offer flexible per-storm service too.",
  },
  {
    icon: "🏠",
    title: "Senior & Homeowner Support",
    desc: "Special care for seniors and homeowners who need a reliable, trusted hand this winter.",
  },
];

const trustBadges = [
  { icon: Shield, text: "Licensed & Insured in Ontario" },
  { icon: Clock, text: "Prompt response after every storm" },
  { icon: Star, text: "5-star service standard" },
  { icon: CheckCircle, text: "Part of the Dura Group family" },
];

const faqs = [
  {
    q: "When do you show up after a snowfall?",
    a: "We monitor forecasts and dispatch crews as soon as snow accumulation hits our service trigger. Most properties are cleared within hours of a storm ending.",
  },
  {
    q: "What's included in a seasonal plan?",
    a: "Seasonal plans cover unlimited service calls for the full winter season — typically November through April. Driveway clearing, walkway clearing, and salting are all included based on your plan tier.",
  },
  {
    q: "Do I need to be home for service?",
    a: "No. We service your property whether you're home or not. We'll send a notification when your property has been cleared.",
  },
  {
    q: "What areas do you service?",
    a: "We serve Brampton, Mississauga, Vaughan, Caledon, Toronto, North York, and Etobicoke. Not sure if we cover your street? Call us.",
  },
  {
    q: "What if it snows again right after you leave?",
    a: "For seasonal plan clients, we return after every significant snowfall at no extra charge. That's the whole point of the plan.",
  },
  {
    q: "Are you insured?",
    a: "Yes. DuraSnow is fully insured in Ontario. You're covered from the moment we step on your property.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    city: "Brampton",
    text: "Finally a snow removal company I can actually count on. My driveway is always clear when I need to leave for work.",
    stars: 5,
  },
  {
    name: "Michael T.",
    city: "Mississauga",
    text: "Professional, punctual, and great value. The seasonal plan is a no-brainer for anyone in the GTA.",
    stars: 5,
  },
  {
    name: "Linda K.",
    city: "Vaughan",
    text: "As a senior homeowner I was nervous about winter. DuraSnow has been an absolute lifesaver.",
    stars: 5,
  },
];

const areas = ["Brampton", "Mississauga", "Vaughan", "Caledon", "Toronto", "North York", "Etobicoke"];

// viewBox 280×90 → at w-64 (256px wide) height = 82px — good for hero
function DuraSnowOval() {
  return (
    <svg viewBox="0 0 280 90" className="w-64 h-auto mx-auto lg:mx-0" aria-hidden>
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

export default function HomePage() {
  return (
    <>
      {/* Hero — dark background with translucent snowy driveway photo */}
      <section className="relative bg-brand-dark text-white py-20 px-4 overflow-hidden">
        {/* Snowy driveway photo — light overlay on dark background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero-snow.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
        />

        {/* Gradient fade so left-side text stays fully readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/70 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <DuraSnowOval />
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mt-8 mb-6">
              Snow Removal <br />
              <span className="text-brand-blue">Done Right.</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Residential driveway clearing, walkway service, and salting — handled by
              a local, licensed, and insured team you can trust. Seasonal plans
              available now.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href="/contact"
                className="bg-brand-blue hover:bg-brand-blue-dark text-white font-bold px-8 py-4 rounded-lg text-center transition-colors"
              >
                Get a Free Quote
              </Link>
              <a
                href="tel:+19057826332"
                className="flex items-center justify-center gap-2 border border-white/30 hover:border-brand-blue text-white px-8 py-4 rounded-lg transition-colors font-semibold"
              >
                <Phone className="w-5 h-5 text-brand-blue" />
                (905) 782-6332
              </a>
            </div>
            <div className="flex flex-wrap gap-4">
              {trustBadges.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-slate-300">
                  <Icon className="w-4 h-4 text-brand-blue" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Quote form */}
          <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-white mb-1">Request a Free Quote</h2>
            <p className="text-slate-400 text-sm mb-6">
              Get your seasonal plan locked in before spots fill up.
            </p>
            <QuoteForm />
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div className="bg-brand-dark">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-10 block">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#ffffff" />
        </svg>
      </div>

      {/* Urgency Banner */}
      <section className="bg-brand-blue text-white py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <p className="font-semibold text-sm md:text-base">
              Limited winter spots available — seasonal plans are filling up fast.
            </p>
          </div>
          <Link
            href="/pricing"
            className="whitespace-nowrap bg-white text-brand-blue-dark font-bold px-5 py-2 rounded-lg text-sm hover:bg-brand-tint transition-colors"
          >
            See Plans →
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 bg-white" id="services">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">
              Everything You Need This Winter
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              From full seasonal coverage to storm-by-storm service — DuraSnow handles
              every snow and ice situation so you don&apos;t have to.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="border border-slate-200 rounded-xl p-6 hover:border-brand-blue hover:shadow-md transition-all"
              >
                <span className="text-3xl mb-4 block">{s.icon}</span>
                <h3 className="font-bold text-brand-dark mb-2">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-brand-blue font-semibold hover:text-brand-blue-dark transition-colors"
            >
              View all services <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Seasonal Plans CTA */}
      <section className="py-20 px-4 bg-brand-dark text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-12 h-12 text-brand-blue" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Lock In Your Seasonal Plan Now
          </h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            One flat rate. Unlimited service calls all winter. No surprise charges, no
            calls to make when it snows — we just show up. Seasonal spots are limited.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pricing"
              className="bg-brand-blue hover:bg-brand-blue-dark text-white font-bold px-8 py-4 rounded-lg transition-colors"
            >
              View Seasonal Plans
            </Link>
            <Link
              href="/contact"
              className="border border-white/30 hover:border-brand-blue text-white px-8 py-4 rounded-lg font-semibold transition-colors"
            >
              Talk to Us First
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-dark mb-4">
              What GTA Homeowners Are Saying
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-slate-800">{t.name}</span>
                  <span className="text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {t.city}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-brand-dark mb-4">
            Proudly Serving the Greater Toronto Area
          </h2>
          <p className="text-slate-500 mb-8">
            Based in Brampton — we cover the entire GTA and surrounding communities.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {areas.map((a) => (
              <span
                key={a}
                className="bg-brand-tint text-brand-blue-dark border border-brand-blue/20 px-4 py-2 rounded-full text-sm font-medium"
              >
                {a}
              </span>
            ))}
          </div>
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 text-brand-blue font-semibold hover:text-brand-blue-dark transition-colors"
          >
            See all service areas <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-dark mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-brand-dark mb-2">{f.q}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-brand-blue text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Don&apos;t Get Caught in the Snow. Book Now.
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Seasonal plans are filling up. Secure your spot before winter hits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-brand-blue-dark font-bold px-8 py-4 rounded-lg hover:bg-brand-tint transition-colors"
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

      <FloatingCTA />
    </>
  );
}
