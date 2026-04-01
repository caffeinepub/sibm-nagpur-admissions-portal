import { Link } from "@tanstack/react-router";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/" },
  { label: "Programmes", to: "/" },
  { label: "Admissions", to: "/" },
  { label: "Faculty", to: "/" },
  { label: "Facilities", to: "/" },
  { label: "Contact", to: "/" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header>
      {/* Utility Bar */}
      <div className="bg-[#9B1C2A] text-white px-4 py-1.5 flex items-center justify-between text-xs">
        <span>Symbiosis Institute of Business Management, Nagpur</span>
        <div className="flex items-center gap-3 text-white/80">
          <span className="cursor-pointer hover:text-white">📧</span>
          <span className="cursor-pointer hover:text-white">📞</span>
          <span className="cursor-pointer hover:text-white">🔍</span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-[#9B1C2A]" />
            <div>
              <div className="text-xl font-bold text-[#9B1C2A] leading-tight tracking-wide">
                SIBM NAGPUR
              </div>
              <div className="text-[10px] text-gray-500 leading-tight">
                Symbiosis Institute of Business Management
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            data-ocid="nav.link"
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#9B1C2A] hover:bg-red-50 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden p-2 text-gray-600"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#9B1C2A]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
