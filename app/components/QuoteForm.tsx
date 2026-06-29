"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CheckCircle className="w-14 h-14 text-brand-green mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Request Received!</h3>
        <p className="text-slate-300 max-w-sm">
          We&apos;ll be in touch within 24 hours to confirm your quote. For urgent
          requests, call us directly.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-green transition-colors text-sm";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="John Smith"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="(905) 000-0000"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">
          Email Address
        </label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="john@email.com"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">
          Service Address *
        </label>
        <input
          type="text"
          required
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          placeholder="123 Main St, Brampton, ON"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">
          Service Type *
        </label>
        <select
          required
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className={inputClass}
        >
          <option value="">Select a service...</option>
          <option value="seasonal">Seasonal Snow Removal Plan</option>
          <option value="storm">Storm-by-Storm Service</option>
          <option value="driveway">Driveway Clearing</option>
          <option value="walkway">Walkway Clearing</option>
          <option value="salting">Salting & Ice Control</option>
          <option value="senior">Senior/Homeowner Support</option>
          <option value="unsure">Not Sure — Help Me Choose</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-300 mb-1">
          Additional Details
        </label>
        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your property, driveway size, or any special requests..."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-colors text-base"
      >
        <Send className="w-5 h-5" />
        Request My Free Quote
      </button>

      <p className="text-xs text-slate-500 text-center">
        We respond within 24 hours. No spam, ever.
      </p>
    </form>
  );
}
