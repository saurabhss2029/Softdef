"use client";

import { useState } from "react";
import { Leaf } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Type's Of plant's", href: "#shop" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#" },
];

const socials = [
  { label: "FB", href: "#" },
  { label: "TW", href: "#" },
  { label: "LI", href: "#" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer id="contact" className="border-t border-cream/10 mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-3 gap-10">
        <div className="flex flex-col gap-3">
          <a href="#" className="flex items-center gap-2 font-display text-lg font-semibold text-cream">
            <Leaf className="text-forest-300" size={20} aria-hidden="true" />
            FloraVision.
          </a>
          <p className="text-cream/50 text-sm font-body max-w-xs">
            &quot;From lush indoor greens to vibrant outdoor blooms, our
            plants are crafted to thrive and elevate your living
            environment.&quot;
          </p>
        </div>

        <nav aria-label="Quick links">
          <h3 className="text-cream font-display font-semibold mb-4">Quick Link&apos;s</h3>
          <ul className="flex flex-col gap-2.5 text-cream/60 text-sm font-body">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="hover:text-cream transition-colors underline-offset-2 hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-cream font-display font-semibold mb-4">For Every Update.</h3>
          {submitted ? (
            <p className="text-forest-300 text-sm font-body" role="status">
              Thanks — you&apos;re subscribed!
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email"
                className="flex-1 min-w-0 rounded-full bg-cream/5 border border-cream/20 px-4 py-2.5 text-sm text-cream placeholder:text-cream/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-full bg-cream text-forest-900 text-sm font-semibold hover:bg-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold whitespace-nowrap"
              >
                SUBSCRIBE
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-cream/10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-cream/50 text-xs font-body">
        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a key={s.label} href={s.href} className="hover:text-cream transition-colors">
              {s.label}
            </a>
          ))}
        </div>
        <p>FloraVision © all right reserve</p>
      </div>
    </footer>
  );
}
