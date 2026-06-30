"use client";

import { useState } from "react";
import { Search, ShoppingBag, Menu, X, ChevronDown, Leaf } from "lucide-react";
import { navLinks } from "@/data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-50">
      <nav
        className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 lg:h-20"
        aria-label="Main navigation"
      >
        <a href="#" className="flex items-center gap-2 font-display text-lg font-semibold text-cream">
          <Leaf className="text-forest-300" size={20} aria-hidden="true" />
          FloraVision.
        </a>

        <ul className="hidden lg:flex items-center gap-8 font-body text-sm text-cream/80">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="flex items-center gap-1 hover:text-cream transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold rounded-sm"
              >
                {link.label}
                {link.hasDropdown && <ChevronDown size={14} />}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <button
            aria-label="Search"
            className="p-2 rounded-full text-cream/80 hover:text-cream hover:bg-cream/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <Search size={18} />
          </button>
          <button
            aria-label="Cart, 0 items"
            className="p-2 rounded-full text-cream/80 hover:text-cream hover:bg-cream/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <ShoppingBag size={18} />
          </button>
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="p-2 rounded-full text-cream/80 hover:text-cream hover:bg-cream/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          >
            <Menu size={18} />
          </button>
        </div>

        <button
          className="lg:hidden p-2 rounded-full text-cream hover:bg-cream/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div
        className={`lg:hidden fixed inset-0 top-16 bg-forest-900/98 backdrop-blur-md transition-transform duration-300 z-40 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col gap-1 p-6 font-body text-lg">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3 border-b border-cream/10 text-cream/90 hover:text-cream"
              >
                {link.label}
                {link.hasDropdown && <ChevronDown size={16} />}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3 p-6">
          <button aria-label="Search" className="p-2.5 rounded-full bg-cream/10 text-cream">
            <Search size={18} />
          </button>
          <button aria-label="Cart" className="p-2.5 rounded-full bg-cream/10 text-cream">
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
