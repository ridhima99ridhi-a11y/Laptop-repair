import React, { useState } from "react";
import BookingModal from "../pages/BookingModal";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <section
        aria-label="Hero section"
        className="w-full bg-gradient-to-b from-[#001B2E] to-[#003B55] text-white"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6 py-10 lg:py-20">
          {/* IMAGE FIRST ON MOBILE */}
          <div className="flex justify-center mb-8 lg:hidden">
            <img
              src="https://i.pinimg.com/1200x/eb/46/d7/eb46d710d1cdace30636ca1531106582.jpg"
              alt="Laptop repair technician"
              className="w-full h-56 sm:h-72 object-cover rounded-xl shadow-2xl border border-white/10"
            />
          </div>

          {/* MAIN GRID */}
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* LEFT TEXT */}
            <div className="space-y-6 text-center lg:text-left">
              <p className="text-xs font-semibold tracking-[0.25em] text-cyan-300/80 uppercase">
                Laptop & MacBook Repair Experts
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Fast & Reliable Laptop
                <br className="hidden lg:block" /> Repair Services
              </h1>

              <p className="text-sm sm:text-base text-slate-200/90 max-w-lg mx-auto lg:mx-0">
                Professional laptop repair solutions delivered with speed,
                precision, and expert care.
              </p>

              {/* BUTTONS */}
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4">
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="inline-flex items-center justify-center rounded-full bg-[#FF3B30] px-6 py-2.5 text-sm sm:text-base font-semibold shadow-lg shadow-red-500/40 hover:bg-red-600 transition-colors"
                >
                  Book a Service
                </button>

                <a
                  href="tel:+91XXXXXXXXXX"
                  className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-2.5 text-sm sm:text-base font-semibold text-slate-50/90 hover:bg-white/10 transition-colors"
                >
                  Call Now
                </a>
              </div>

              {/* STATS */}
              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                <div>
                  <p className="text-xl sm:text-2xl font-semibold">2000+</p>
                  <p className="text-[11px] sm:text-xs text-slate-200/80 uppercase tracking-wide">
                    Devices Repaired
                  </p>
                </div>

                <div>
                  <p className="text-xl sm:text-2xl font-semibold">15+</p>
                  <p className="text-[11px] sm:text-xs text-slate-200/80 uppercase tracking-wide">
                    Years Expertise
                  </p>
                </div>

                <div>
                  <p className="text-xl sm:text-2xl font-semibold">95%</p>
                  <p className="text-[11px] sm:text-xs text-slate-200/80 uppercase tracking-wide">
                    Customer Satisfaction
                  </p>
                </div>

                <div>
                  <p className="text-xl sm:text-2xl font-semibold">8+</p>
                  <p className="text-[11px] sm:text-xs text-slate-200/80 uppercase tracking-wide">
                    Technicians
                  </p>
                </div>
              </div>
            </div>

            {/* IMAGE DESKTOP */}
            <div className="hidden lg:flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-cyan-500/20 blur-3xl" />
                <div className="relative rounded-[2.2rem] bg-white/5 border border-white/15 shadow-[0_28px_80px_rgba(15,23,42,0.85)] overflow-hidden">
                  <img
                    src="https://i.pinimg.com/1200x/eb/46/d7/eb46d710d1cdace30636ca1531106582.jpg"
                    alt="Laptop repair technician"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </>
  );
}
