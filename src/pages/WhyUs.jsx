// src/sections/ExperienceSection.jsx
import React from "react";

export default function ExperienceSection() {
  return (
    <section
      id="professionals"
      aria-label="Experienced laptop repair professionals"
      className="w-full bg-[#022C3A] py-12 lg:py-14"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-10 lg:py-12">
        {/* OUTER GRID: LEFT TEXT BLOCK + RIGHT IMAGE */}
        <div className="lg:grid lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16 xl:gap-20">
          {/* ================= LEFT SIDE: HEADING + 2-COLUMN CONTENT ================= */}
          <div>
            {/* TOP LABEL + HEADING */}
            <header className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="inline-block h-px w-12 rounded-full bg-[#FFB35A]" />
                <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-[#FFB35A] uppercase">
                  WE’RE PROFESSIONALS
                </p>
              </div>

              <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-tight text-white">
                Our Technicians Have Years Of Experience Fixing Laptops Of All
                Brands &amp; Models
              </h2>
            </header>

            {/* INNER 2-COLUMN AREA (CARD + VERTICAL LINE + BULLETS) */}
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_auto_minmax(0,1fr)] lg:items-stretch lg:gap-10">
              {/* LEFT: TEXT CARD */}
              <article className="bg-[#043249] rounded-3xl border border-white/10 px-7 py-7 text-[15px] leading-relaxed text-slate-100 shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
                <p>
                  With <span className="font-semibold">over a decade of experience</span>, our
                  expert technicians have handled{" "}
                  <span className="font-semibold">thousands of cases</span> across every major
                  laptop brand and model.
                </p>

                <p className="mt-4">
                  We specialize in chip-level motherboard repairs, data recovery,
                  and complex diagnostics — ensuring{" "}
                  <span className="font-semibold">
                    quick service, genuine spare parts, and long-lasting solutions
                  </span>{" "}
                  every single time.
                </p>
              </article>

              {/* CENTER: VERTICAL YELLOW LINE */}
              <div className="hidden lg:flex items-stretch justify-center">
                <span className="h-full w-[3px] rounded-full bg-[#FFB739]" />
              </div>

              {/* RIGHT: BULLET LIST */}
              <div className="flex flex-col justify-center gap-6 lg:pl-2">
                {/* Bullet 1 */}
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-500 text-sm">
                    ✓
                  </span>
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-slate-50">
                      All Major Brands Covered
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-slate-200/80">
                      Dell, HP, Lenovo, Asus, Acer &amp; more
                    </p>
                  </div>
                </div>

                {/* Bullet 2 */}
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-500 text-sm">
                    ✓
                  </span>
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-slate-50">
                      Customer Satisfaction First
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-slate-200/80">
                      95%+ happy clients across Delhi NCR
                    </p>
                  </div>
                </div>

                {/* Bullet 3 */}
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-500 text-sm">
                    ✓
                  </span>
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-slate-50">
                      Comprehensive Repairs
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-slate-200/80">
                      From hardware to software, we fix it all
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE: IMAGE ================= */}
          <figure className="mt-10 lg:mt-2 flex justify-center lg:justify-end">
            {/* Square on mobile, portrait on larger screens */}
            <div
              className="
                w-full max-w-[360px]
                aspect-square sm:aspect-[4/5] lg:aspect-[3/4]
                rounded-[2.7rem] overflow-hidden
                border border-white/10 bg-slate-900/40
                shadow-[0_24px_60px_rgba(0,0,0,0.6)]
              "
            >
              <img
                src="https://uniquesystemsolutions.com/wp-content/uploads/2025/09/Profile-768x1408.png"
                alt="Laptop repair technician greeting a customer"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
