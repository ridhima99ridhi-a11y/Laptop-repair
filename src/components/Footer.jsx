import React from "react";
import {
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiLinkedin,
  FiYoutube,
  FiPhone,
  FiMail,
  FiMapPin,
} from "react-icons/fi";

export default function Footer() {
  return (
    <footer
      aria-label="Website footer"
      className="bg-[#020b1a] text-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16">
        {/* Top 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          {/* Column 1: Brand & Social */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 font-semibold text-white">
                TC
              </div>
              <div className="leading-tight">
                <p className="text-base font-semibold text-white">TechCare</p>
                <p className="text-sm text-slate-300">Solutions</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-300">
              Your trusted partner for all tech services.
              <br />
              Professional, reliable, and affordable
              <br />
              solutions for your technology needs.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#"
                aria-label="Visit TechCare Facebook page"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900/60 text-slate-100 transition-transform transition-colors duration-200 hover:bg-blue-600/80 hover:text-white hover:-translate-y-0.5"
              >
                <FiFacebook className="text-lg" aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="Visit TechCare Twitter profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900/60 text-slate-100 transition-transform transition-colors duration-200 hover:bg-blue-600/80 hover:text-white hover:-translate-y-0.5"
              >
                <FiTwitter className="text-lg" aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="Visit TechCare Instagram profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900/60 text-slate-100 transition-transform transition-colors duration-200 hover:bg-blue-600/80 hover:text-white hover:-translate-y-0.5"
              >
                <FiInstagram className="text-lg" aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="Visit TechCare LinkedIn page"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900/60 text-slate-100 transition-transform transition-colors duration-200 hover:bg-blue-600/80 hover:text-white hover:-translate-y-0.5"
              >
                <FiLinkedin className="text-lg" aria-hidden="true" />
              </a>
              <a
                href="#"
                aria-label="Visit TechCare YouTube channel"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900/60 text-slate-100 transition-transform transition-colors duration-200 hover:bg-blue-600/80 hover:text-white hover:-translate-y-0.5"
              >
                <FiYoutube className="text-lg" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <nav aria-label="Quick links">
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href="#home"
                  className="hover:text-white transition-colors duration-150"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-white transition-colors duration-150"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-white transition-colors duration-150"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="hover:text-white transition-colors duration-150"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:text-white transition-colors duration-150"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors duration-150"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Column 3: Our Services */}
          <nav aria-label="Our services">
            <h3 className="text-lg font-semibold text-white mb-4">
              Our Services
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>Laptop Repair</span>
              </li>
              <li className="flex items-center">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>Printer Repair</span>
              </li>
              <li className="flex items-center">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>CCTV Installation</span>
              </li>
              <li className="flex items-center">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>IT Support</span>
              </li>
              <li className="flex items-center">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>Data Recovery</span>
              </li>
              <li className="flex items-center">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>Network Setup</span>
              </li>
            </ul>
          </nav>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact Us
            </h3>
            <div className="space-y-4 text-sm text-slate-300">
              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/70 text-sky-400">
                  <FiPhone aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-slate-100">Phone</p>
                  <p>+91 98765 43210</p>
                  <p>+91 87654 32109</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/70 text-sky-400">
                  <FiMail aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-slate-100">Email</p>
                  <p>info@techcare.com</p>
                  <p>support@techcare.com</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/70 text-sky-400">
                  <FiMapPin aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-slate-100">Address</p>
                  <p>Sector 15, Gurgaon</p>
                  <p>Haryana - 122001</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-slate-800" />

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 TechCare Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="#"
              className="hover:text-slate-100 transition-colors duration-150"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-slate-100 transition-colors duration-150"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
