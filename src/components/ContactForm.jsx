"use client";
import { useState } from "react";

const WHATSAPP_NUMBER = "919876543210";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    propertyType: "",
    budget: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const lines = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.propertyType && `Property: ${form.propertyType}`,
      form.budget && `Budget: ${form.budget}`,
      `\nMessage: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
    window.open(url, "_blank");
  };

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const inputClass =
    "w-full bg-surface-accent border border-border-subtle text-cream px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-copper transition-colors duration-300 placeholder:text-text-muted";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block font-accent text-xs tracking-[0.08em] uppercase text-text-secondary mb-2">
          Name *
        </label>
        <input
          type="text"
          id="name"
          required
          value={form.name}
          onChange={update("name")}
          placeholder="Your full name"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="phone" className="block font-accent text-xs tracking-[0.08em] uppercase text-text-secondary mb-2">
          Phone *
        </label>
        <input
          type="tel"
          id="phone"
          required
          value={form.phone}
          onChange={update("phone")}
          placeholder="+91 98765 43210"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="email" className="block font-accent text-xs tracking-[0.08em] uppercase text-text-secondary mb-2">
          Email
        </label>
        <input
          type="email"
          id="email"
          value={form.email}
          onChange={update("email")}
          placeholder="you@example.com"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="propertyType" className="block font-accent text-xs tracking-[0.08em] uppercase text-text-secondary mb-2">
          Property Type
        </label>
        <select
          id="propertyType"
          value={form.propertyType}
          onChange={update("propertyType")}
          className={inputClass}
        >
          <option value="">Select type</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Office">Office</option>
          <option value="Commercial">Commercial</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="budget" className="block font-accent text-xs tracking-[0.08em] uppercase text-text-secondary mb-2">
          Budget Range
        </label>
        <select
          id="budget"
          value={form.budget}
          onChange={update("budget")}
          className={inputClass}
        >
          <option value="">Select budget</option>
          <option value="Under ₹5L">Under ₹5L</option>
          <option value="₹5-10L">₹5–10L</option>
          <option value="₹10-20L">₹10–20L</option>
          <option value="₹20L+">₹20L+</option>
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block font-accent text-xs tracking-[0.08em] uppercase text-text-secondary mb-2">
          Message *
        </label>
        <textarea
          id="message"
          required
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us about your space, timeline, or any specific requirements..."
          className={inputClass + " resize-none"}
        />
      </div>

      <button type="submit" className="btn-primary w-full justify-center">
        Send via WhatsApp
      </button>

      <p className="text-text-muted text-xs text-center">
        This form opens WhatsApp with your message pre-filled.
      </p>
    </form>
  );
}
