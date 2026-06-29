import { Phone, Mail, MapPin, Clock } from "lucide-react";
import QuoteForm from "../components/QuoteForm";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "(905) 782-6332",
    href: "tel:+19057826332",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@durasnow.ca",
    href: "mailto:info@durasnow.ca",
  },
  {
    icon: MapPin,
    label: "Based In",
    value: "Brampton, ON — Serving the GTA",
    href: null,
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-dark text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
          <p className="text-slate-300 text-lg">
            Ready to secure your winter coverage? Request a free quote or call us
            directly — we respond fast.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-2xl font-bold text-brand-dark mb-2">
              Request a Free Quote
            </h2>
            <p className="text-slate-500 mb-8">
              Fill out the form and we&apos;ll get back to you within 24 hours with a
              quote tailored to your property.
            </p>
            <div className="bg-brand-dark rounded-2xl p-6 md:p-8">
              <QuoteForm />
            </div>
          </div>

          {/* Contact info */}
          <div>
            <h2 className="text-2xl font-bold text-brand-dark mb-2">Contact Details</h2>
            <p className="text-slate-500 mb-8">
              Prefer to speak directly? Call us anytime during business hours.
            </p>

            <div className="space-y-5 mb-10">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-tint rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-slate-800 font-medium hover:text-brand-green transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-slate-800 font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-brand-tint border border-brand-blue/20 rounded-xl p-6">
              <h3 className="font-bold text-brand-dark mb-2">
                Limited Winter Spots Available
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Seasonal plans fill up fast as winter approaches. Don&apos;t wait until
                the first snowfall to get set up — contact us now to secure your spot.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
