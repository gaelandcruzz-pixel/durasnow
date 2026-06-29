import Link from "next/link";
import { Shield, Star, Users, CheckCircle } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Trust",
    desc: "We say what we mean and do what we say. No hidden fees, no missed visits, no excuses.",
  },
  {
    icon: Star,
    title: "Quality",
    desc: "Every driveway is cleared to the same standard we'd want at our own homes.",
  },
  {
    icon: Users,
    title: "Transparency",
    desc: "You know what you're paying, when we're coming, and what we did. Always.",
  },
  {
    icon: CheckCircle,
    title: "Reliability",
    desc: "When it snows, we show up. That's the job. No exceptions.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-dark text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">About DuraSnow</h1>
          <p className="text-slate-300 text-lg">
            Local. Reliable. Built to last — just like our name.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-dark mb-6">Our Story</h2>
          <div className="space-y-5 text-slate-600 leading-relaxed">
            <p>
              DuraSnow was built on one simple idea: GTA homeowners deserve a snow
              removal company they can actually count on. Not one that shows up
              sometimes. Not one that ghosts you mid-season. One that&apos;s there every
              single time it snows — professional, reliable, and done right.
            </p>
            <p>
              We&apos;re part of the Dura Group — a family of home service brands that
              includes DuraPest, DuraJunk, and DuraWash. Every brand in the group was
              built on the same foundation: showing up, doing it right, and treating
              every homeowner like a long-term relationship, not a one-time transaction.
            </p>
            <p>
              Based in Brampton, we serve homeowners across the GTA every winter season.
              Whether you need a full seasonal plan or storm-by-storm service, our crew
              shows up with the equipment, the professionalism, and the standard that
              the Dura name is built on.
            </p>
            <p>
              We&apos;re fully licensed and insured in Ontario. You&apos;re in good hands.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-brand-dark mb-4">What We Stand For</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-slate-200 text-center">
                <div className="w-12 h-12 bg-brand-tint rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-brand-green" />
                </div>
                <h3 className="font-bold text-brand-dark mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">Our Credentials</h2>
          <div className="space-y-3">
            {[
              "Licensed & Insured in Ontario",
              "Part of the Dura Group family of home service brands",
              "Serving Brampton and the GTA",
              "Residential and commercial snow removal",
              "Seasonal plans + storm-by-storm service available",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-slate-700">
                <CheckCircle className="w-4 h-4 text-brand-green shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-brand-blue text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Work With a Team You Can Trust?</h2>
          <p className="text-white/80 mb-8">Request a free quote today and lock in your winter coverage.</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-brand-green-dark font-bold px-8 py-4 rounded-lg hover:bg-brand-tint transition-colors"
          >
            Get a Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}
