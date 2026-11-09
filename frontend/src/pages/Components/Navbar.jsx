import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar({ activeLink = "" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <img src="/logo.png" alt="Tandav Logo" className="h-9 w-auto object-contain" />
          <span className="font-bold text-lg tracking-tight text-[#E6B13D]">
            Tandav
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link to="/" className={`transition hover:text-orange-600 ${activeLink === "home" ? "font-semibold text-orange-600" : ""}`}>Home</Link>
          <Link to="/templates" className={`transition hover:text-orange-600 ${activeLink === "templates" ? "font-semibold text-orange-600" : ""}`}>Templates</Link>
          <Link to="/pricing" className={`transition hover:text-orange-600 ${activeLink === "pricing" ? "font-semibold text-orange-600" : ""}`}>Pricing</Link>
          <Link to="/about" className={`transition hover:text-orange-600 ${activeLink === "about" ? "font-semibold text-orange-600" : ""}`}>About</Link>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link to="/login" className="text-sm font-semibold text-slate-700 hover:text-orange-600">Login</Link>
          <Link to="/signup" className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-medium text-white shadow-md transition hover:bg-orange-700">Get Started Free</Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-gray-100 md:hidden"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-4">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/templates" onClick={() => setMobileMenuOpen(false)}>Templates</Link>
            <Link to="/pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <div className="flex gap-3 border-t border-gray-100 pt-4">
              <Link to="/login" className="flex-1 rounded-lg border border-gray-200 py-2.5 text-center text-sm font-semibold">Login</Link>
              <Link to="/signup" className="flex-1 rounded-lg bg-orange-600 py-2.5 text-center text-sm font-bold text-white">Get Started</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}