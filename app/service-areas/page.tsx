import Link from "next/link";
import { MapPin, Phone } from "lucide-react";

const areas = [
  {
    name: "Brampton",
    desc: "Our home base. DuraSnow provides the fastest response times and most complete coverage across all Brampton neighborhoods. From Castlemore to Springdale, we've got you covered.",
  },
  {
    name: "Mississauga",
    desc: "Full residential snow removal service across Mississauga including Streetsville, Port Credit, Meadowvale, and surrounding communities.",
  },
  {
    name: "Vaughan",
    desc: "Servicing Woodbridge, Maple, Kleinburg, Concord, and all Vaughan residential neighborhoods with reliable seasonal and storm-by-storm service.",
  },
  {
    name: "Caledon",
    desc: "DuraSnow serves Caledon's residential areas including Bolton, Caledon East, and Inglewood — with service tailored to larger rural and semi-rural properties.",
  },
  {
    name: "Toronto",
    desc: "Residential snow removal across Toronto's west end and surrounding neighborhoods. Fast dispatch, reliable service, and competitive seasonal plans.",
  },
  {
    name: "North York",
    desc: "Serving North York homeowners from Jane/Finch to Willowdale. Full seasonal coverage and storm-by-storm options available.",
  },
  {
    name: "Etobicoke",
    desc: "Complete snow removal service for Etobicoke including Rexdale, Humber Valley, and Islington-City Centre West neighborhoods.",
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      <section className="bg-brand-dark text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Service Areas</h1>
          <p className="text-slate-300 text-lg">
            DuraSnow provides residential snow removal across Brampton and the Greater
            Toronto Area. Based in Brampton — fast response across the entire region.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-2 gap-6">
            {areas.map((area) => (
              <div
                key={area.name}
                className="border border-slate-200 rounded-xl p-6 hover:border-brand-green hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-5 h-5 text-brand-green" />
                  <h2 className="text-xl font-bold text-brand-dark">{area.name}</h2>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-slate-50 rounded-2xl p-8 text-center border border-slate-200">
            <h2 className="text-2xl font-bold text-brand-dark mb-3">
              Don&apos;t See Your City?
            </h2>
            <p className="text-slate-500 mb-6">
              We service a wide area beyond our listed cities. Call us or request a
              quote — chances are we cover your neighborhood.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-brand-green hover:bg-brand-green-dark text-white font-bold px-8 py-3 rounded-lg transition-colors"
              >
                Request a Quote
              </Link>
              <a
                href="tel:+19057826332"
                className="flex items-center justify-center gap-2 border border-slate-300 hover:border-brand-green text-slate-700 font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4" />
                (905) 782-6332
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-brand-dark mb-6">
            Residential Snow Removal Across the GTA
          </h2>
          <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
            <p>
              DuraSnow is a locally-owned residential snow removal company based in
              Brampton, Ontario. We provide professional driveway clearing, walkway
              service, and salting to homeowners across the Greater Toronto Area every
              winter season.
            </p>
            <p>
              Our seasonal snow removal plans are designed for GTA homeowners who want
              reliability without the hassle. We monitor weather forecasts, dispatch our
              crews promptly after every qualifying snowfall, and handle everything so
              you can focus on what matters.
            </p>
            <p>
              Whether you&apos;re in Brampton, Mississauga, Vaughan, or Etobicoke —
              DuraSnow delivers the same high-quality, licensed, and insured service at
              every property we serve. Part of the Dura Group family of home service
              brands.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
