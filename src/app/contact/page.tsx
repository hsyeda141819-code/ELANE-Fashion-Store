"use client";

import { FormEvent, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Sizing & Styling Advice");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div>
      <section className="border-b border-border bg-ivory px-4 py-14 text-center sm:px-6 lg:py-20">
        <p className="text-[11px] uppercase tracking-[0.24em] text-taupe">
          Concierge &amp; Flagships
        </p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          Client Care
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-taupe">
          Dedicated styling consultations, international delivery assistance, and bespoke garment inquiries.
        </p>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Concierge Form */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl text-charcoal">
              Send a Note to Our Atelier
            </h2>
            <p className="mt-2 text-sm text-taupe">
              Our client advisors respond to all international inquiries within one business day.
            </p>

            {submitted ? (
              <div className="mt-8 border border-border bg-ivory p-8">
                <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">
                  Message Received
                </p>
                <h3 className="mt-2 font-serif text-2xl text-charcoal">
                  Thank you for reaching out
                </h3>
                <p className="mt-2 text-sm text-charcoal-soft">
                  An ÉLANE client concierge will reply to your inquiry shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 border border-charcoal px-6 py-2.5 text-[11px] uppercase tracking-[0.18em] text-charcoal hover:bg-beige"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  >
                    <option>Sizing &amp; Styling Advice</option>
                    <option>Order &amp; International Shipping</option>
                    <option>Returns &amp; Exchanges</option>
                    <option>Private Atelier Appointment</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-charcoal px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-charcoal-soft"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Boutiques & Service Info */}
          <div className="space-y-8 lg:col-span-5">
            <div id="boutiques" className="border border-border bg-ivory p-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">
                Flagship Salons
              </p>
              <div className="mt-4 space-y-5 text-sm">
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                  <div>
                    <p className="font-serif text-lg text-charcoal">
                      Paris — Saint-Honoré
                    </p>
                    <p className="text-xs text-taupe">
                      18 Rue du Faubourg Saint-Honoré, 75008 Paris
                      <br />
                      Mon–Sat · 10:30 – 19:00
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                  <div>
                    <p className="font-serif text-lg text-charcoal">
                      Milan — Brera Atelier
                    </p>
                    <p className="text-xs text-taupe">
                      Via Solferino 14, 20121 Milano MI
                      <br />
                      Tue–Sat · 11:00 – 19:30
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2 border-t border-border pt-4 text-xs text-charcoal-soft">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-3.5 w-3.5 text-taupe" />
                  <span>concierge@elane-maison.example</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="h-3.5 w-3.5 text-taupe" />
                  <span>+33 1 86 95 00 40 (Paris Desk)</span>
                </div>
              </div>
            </div>

            <div id="shipping" className="border border-border bg-ivory p-6">
              <h3 className="font-serif text-xl text-charcoal">
                International Shipping
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-taupe">
                Complimentary DHL Express shipping applies automatically on all orders over $350 USD. Standard tracked courier shipping is $20 USD (2–4 business days).
              </p>
            </div>

            <div id="returns" className="border border-border bg-ivory p-6">
              <h3 className="font-serif text-xl text-charcoal">
                Returns &amp; Exchanges
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-taupe">
                Unworn pieces with original atelier tags and garment dust bags may be returned or exchanged within 30 days of delivery with complimentary courier pickup.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
