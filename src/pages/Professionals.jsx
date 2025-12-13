import React from "react";
import technicianImg from "../assets/images/technician2.jpg";

export default function ExperienceSection() {
  return (
    <section
      id="why-choose-us"
      aria-label="Why choose our laptop repair services"
      className="w-full bg-[#F5F7FA]" // ✅ not pure white
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* ================= LEFT: IMAGE + STATS ================= */}
          <figure className="relative">
            <div className="relative h-[420px] sm:h-[460px] lg:h-[480px]">
              {/* subtle glow behind image (optional but premium) */}
              <div className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-slate-900/5 blur-2xl" />

              <img
                src={technicianImg}
                alt="Experienced laptop repair technician working on a device"
                className="relative h-full w-full object-cover rounded-[2.5rem] shadow-[0_24px_60px_rgba(15,46,63,0.25)]"
              />

              {/* ✅ Overlapping stats bar (BOTTOM CENTER) */}
              <div className="pointer-events-none absolute -bottom-8 left-1/2 w-[92%] sm:w-[82%] -translate-x-1/2">
                <div className="pointer-events-auto rounded-3xl bg-[#032B3A]/95 backdrop-blur border border-white/10 text-slate-100 px-6 sm:px-8 py-4 sm:py-5 shadow-[0_22px_55px_rgba(2,10,20,0.35)]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6">
                    {/* Item 1 */}
                    <div className="flex flex-col">
                      <span className="text-base sm:text-lg font-semibold tracking-tight">
                        5+ Years
                      </span>
                      <span className="text-xs sm:text-sm text-slate-300">
                        Of Experience
                      </span>
                    </div>

                    {/* divider (only on desktop) */}
                    <span className="hidden sm:block h-8 w-px bg-white/10" />

                    {/* Item 2 */}
                    <div className="flex flex-col">
                      <span className="text-base sm:text-lg font-semibold tracking-tight">
                        3K+ Laptops
                      </span>
                      <span className="text-xs sm:text-sm text-slate-300">
                        Successfully Repaired
                      </span>
                    </div>

                    <span className="hidden sm:block h-8 w-px bg-white/10" />

                    {/* Item 3 */}
                    <div className="flex flex-col">
                      <span className="text-base sm:text-lg font-semibold tracking-tight">
                        4.9 / 5
                      </span>
                      <span className="text-xs sm:text-sm text-slate-300">
                        Customer Ratings
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* extra space so next section doesn't touch banner */}
              <div className="h-10" />
            </div>
          </figure>

          {/* ================= RIGHT: TEXT CONTENT ================= */}
          <div className="flex flex-col">
            {/* Label */}
            <header className="mb-4 sm:mb-5">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-10 bg-orange-500 rounded-full" />
                <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-orange-500 uppercase">
                  Why Choose Us
                </span>
              </div>
            </header>

            {/* Heading */}
            <h2 className="text-[#0F2E3F] font-bold text-[2.4rem] sm:text-[2.6rem] lg:text-[2.8rem] leading-[1.15] tracking-tight mb-6 sm:mb-7">
              We Are Certified Technicians
              <br />
              Provides Quick, Affordable,
              <br />
              And Trustworthy Repair Services
            </h2>

            {/* Bullet List */}
            <ul className="space-y-3.5 sm:space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-emerald-500 bg-emerald-500/10">
                  <svg
                    className="h-3 w-3 text-emerald-500"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 8.5L6.25 11L12 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <p className="text-[0.98rem] sm:text-base leading-[1.45rem] sm:leading-[1.5rem] text-[#0F2E3F]">
                  Same-day Repairs Available
                </p>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-emerald-500 bg-emerald-500/10">
                  <svg
                    className="h-3 w-3 text-emerald-500"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 8.5L6.25 11L12 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <p className="text-[0.98rem] sm:text-base leading-[1.45rem] sm:leading-[1.5rem] text-[#0F2E3F]">
                  Affordable Pricing – No Hidden Charges
                </p>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-emerald-500 bg-emerald-500/10">
                  <svg
                    className="h-3 w-3 text-emerald-500"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 8.5L6.25 11L12 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <p className="text-[0.98rem] sm:text-base leading-[1.45rem] sm:leading-[1.5rem] text-[#0F2E3F]">
                  Skilled &amp; Experienced Technicians
                </p>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-emerald-500 bg-emerald-500/10">
                  <svg
                    className="h-3 w-3 text-emerald-500"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 8.5L6.25 11L12 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <p className="text-[0.98rem] sm:text-base leading-[1.45rem] sm:leading-[1.5rem] text-[#0F2E3F]">
                  Pick &amp; Drop Facility Across Delhi NCR
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
