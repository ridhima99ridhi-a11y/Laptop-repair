// Navbar.jsx
import React, { useState } from "react";
import { FiMail, FiPhone, FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOthersOpen, setDesktopOthersOpen] = useState(false);
  const [mobileOthersOpen, setMobileOthersOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileOpen((prev) => !prev);
    // Close mobile "Others" when closing main menu
    if (mobileOpen) setMobileOthersOpen(false);
  };

  const toggleMobileOthers = () => {
    setMobileOthersOpen((prev) => !prev);
  };

  return (
    <header className="w-full">
      {/* Top Info Bar */}
      <div className="w-full bg-[#00344A]">
        <div className="mx-auto flex h-11 items-center justify-center gap-4 px-4 text-xs text-white/80 sm:h-12 sm:justify-between sm:px-6 lg:px-8 lg:text-sm max-w-7xl flex-wrap">
          <div className="flex items-center gap-2">
            <FiMail className="h-4 w-4 text-white" />
            <a
              href="mailto:info@laptopcare.com"
              className="transition-colors hover:text-white"
            >
              info@laptopcare.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <FiPhone className="h-4 w-4 text-white" />
            <a
              href="tel:+919876543210"
              className="transition-colors hover:text-white"
            >
              +91 98765 43210
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="sticky top-0 z-50 bg-white shadow-md shadow-slate-900/5">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00344A] text-sm font-semibold text-white">
              LC
            </div>
            <span className="text-lg font-semibold tracking-tight text-[#00344A]">
              LaptopCare
            </span>
          </Link>

          {/* Center Nav Links (Desktop) */}
          <nav className="hidden items-center justify-center gap-8 lg:flex">
            <a
              href="#home"
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[#00344A]"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[#00344A]"
            >
              About
            </a>
            <a
              href="#services"
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[#00344A]"
            >
              Services
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[#00344A]"
            >
              Pricing
            </a>

            {/* Brands goes to /brands route */}
            <Link
              to="/brands"
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[#00344A]"
            >
              Brands
            </Link>

            {/* Others Dropdown (Desktop) */}
            <div
              className="relative"
              onMouseEnter={() => setDesktopOthersOpen(true)}
              onMouseLeave={() => setDesktopOthersOpen(false)}
            >
              <button
                type="button"
                className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 transition-colors hover:text-[#00344A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                aria-haspopup="true"
                aria-expanded={desktopOthersOpen}
                onClick={() => setDesktopOthersOpen((prev) => !prev)}
              >
                <span>Others</span>
                <FiChevronDown
                  className={`h-4 w-4 transition-transform ${
                    desktopOthersOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute left-1/2 mt-3 w-44 -translate-x-1/2 rounded-xl bg-[#00344A] py-2 shadow-xl shadow-slate-900/25 transition-all ${
                  desktopOthersOpen
                    ? "pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-1 opacity-0"
                }`}
              >
                <a
                  href="#pricing"
                  className="block px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
                >
                  Pricing
                </a>
                <a
                  href="#testimonials"
                  className="block px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
                >
                  Reviews
                </a>
                <a
                  href="#professionals"
                  className="block px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
                >
                  Value
                </a>
                <a
                  href="#contact"
                  className="block px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
                >
                  Contact
                </a>
                <a
                  href="/blog"
                  className="block px-4 py-2 text-sm text-white transition-colors hover:bg-white/10"
                >
                  Blog
                </a>
              </div>
            </div>
          </nav>

          {/* Right Side: Contact Button + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#FF3B30] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#e23228] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Contact Us
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] focus-visible:ring-offset-2 focus-visible:ring-offset-white lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <FiX className="h-5 w-5" />
              ) : (
                <FiMenu className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Mobile Menu Panel */}
          {mobileOpen && (
            <div className="absolute inset-x-0 top-full mt-1 border-t border-slate-100 bg-white shadow-lg shadow-slate-900/10 lg:hidden">
              <nav className="space-y-2 px-4 pt-4 pb-6">
                <a
                  href="#home"
                  className="block rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="block rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  About
                </a>
                <a
                  href="#services"
                  className="block rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Services
                </a>
                <a
                  href="#pricing"
                  className="block rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Pricing
                </a>

                {/* Brands link in mobile menu */}
                <Link
                  to="/brands"
                  className="block rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Brands
                </Link>

                <a
                  href="#contact"
                  className="block rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Contact
                </a>

                {/* Others Accordion (Mobile) */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={toggleMobileOthers}
                    className="flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                    aria-haspopup="true"
                    aria-expanded={mobileOthersOpen}
                  >
                    <span>Others</span>
                    <FiChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileOthersOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileOthersOpen && (
                    <div className="mt-1 space-y-1 border-l border-slate-200 pl-4">
                      <a
                        href="#pricing"
                        className="block rounded-md px-2 py-1 text-sm text-slate-600 transition-colors hover:bg-slate-50"
                      >
                        Pricing
                      </a>
                      <a
                        href="#testimonials"
                        className="block rounded-md px-2 py-1 text-sm text-slate-600 transition-colors hover:bg-slate-50"
                      >
                        Reviews
                      </a>
                      <a
                        href="#professionals"
                        className="block rounded-md px-2 py-1 text-sm text-slate-600 transition-colors hover:bg-slate-50"
                      >
                        Value
                      </a>
                      <a
                        href="#contact"
                        className="block rounded-md px-2 py-1 text-sm text-slate-600 transition-colors hover:bg-slate-50"
                      >
                        Contact
                      </a>
                      <a
                        href="/blog"
                        className="block rounded-md px-2 py-1 text-sm text-slate-600 transition-colors hover:bg-slate-50"
                      >
                        Blog
                      </a>
                    </div>
                  )}
                </div>

                {/* Contact Button inside Mobile Menu */}
                <a
                  href="#contact"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#FF3B30] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#e23228] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                >
                  Contact Us
                </a>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
