// src/sections/Brands.jsx
import React from "react";

export default function Brands() {
  return (
    <section
      id="brands"
      aria-label="Laptop repair brands and locations"
      className="bg-[#F5F7FA]"
    >
      {/* TOP HERO STRIP */}
      <div className="w-full bg-gradient-to-r from-[#022C3A] via-[#043854] to-[#066084] py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-center text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-wide text-white">
            Laptop-Repair-Gurugram
          </h1>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        {/* Intro heading + paragraph */}
        <article className="space-y-5">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold leading-snug text-[#032B3A]">
            Laptop Repair Service | Unique Computer System Solution
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Are you experiencing laptop issues? Unique Computer System Solutions
            is your trusted destination for{" "}
            <span className="font-semibold">
              professional laptop repair services
            </span>
            . Our team of{" "}
            <span className="font-semibold">skilled technicians</span> specialises
            in diagnosing and fixing all types of{" "}
            <span className="font-semibold">laptop problems</span>, from
            hardware malfunctions to software errors. With years of experience,
            we ensure{" "}
            <span className="font-semibold">
              fast, reliable, and affordable laptop repairs
            </span>{" "}
            to get your device back in top condition.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Visit Unique Computer System Solutions today for{" "}
            <span className="font-semibold">expert laptop repair near you</span>.
          </p>
        </article>

        {/* COMMON SERVICES SECTION */}
        <section className="mt-12 lg:mt-14">
          <header className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">
              Services Near You
            </p>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#032B3A]">
              Common Laptop Repair Services Support Available Near You
            </h3>
          </header>

          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Our team repairs all kinds of laptop parts, including laptop screen
            replacement, laptop keyboard replacement, touchpad replacement,
            motherboard replacement, battery replacement and more. We use
            original parts and have a skilled team to ensure quality service.
          </p>

          {/* SERVICE HIGHLIGHTS GRID (instead of old slider) */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#e4f0ff] to-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                <span className="text-2xl">⌨️</span>
              </div>
              <h4 className="text-base sm:text-lg font-semibold text-[#032B3A]">
                Laptop Keyboard Replacement
              </h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Fix non-responsive or damaged keys with original parts and
                precise fitting.
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-sky-600">
                Keyboard • Trackpad • Input
              </p>
            </div>

            {/* Card 2 */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#ffe7f2] to-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                <span className="text-2xl">🧠</span>
              </div>
              <h4 className="text-base sm:text-lg font-semibold text-[#032B3A]">
                Laptop Motherboard Repair
              </h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Chip-level diagnostics and repair for complex power, display and
                boot issues.
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-pink-600">
                Chip-Level • BGA • IC Repair
              </p>
            </div>

            {/* Card 3 */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#e8fff4] to-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm">
                <span className="text-2xl">🔋</span>
              </div>
              <h4 className="text-base sm:text-lg font-semibold text-[#032B3A]">
                Laptop Battery Replacement
              </h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Original batteries for longer backup, safe charging and
                consistent performance.
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">
                Backup • Power • Performance
              </p>
            </div>
          </div>
        </section>

        {/* POPULAR SHOPS / CITIES */}
        <section className="mt-14 lg:mt-16 text-center">
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#032B3A]">
            Popular Laptop Repair Shops Near You
          </h3>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We provide 100% professional support for your device near your
            location. Choose your area to get quick assistance from our nearby
            service centres.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button className="inline-flex min-w-[140px] items-center justify-center rounded-full bg-[#022C3A] px-7 py-3 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(2,44,58,0.45)] hover:bg-[#03384f] transition">
              Gurgaon
            </button>
            <button className="inline-flex min-w-[140px] items-center justify-center rounded-full border border-[#022C3A]/15 bg-white px-7 py-3 text-sm font-semibold text-[#022C3A] shadow-sm hover:bg-slate-50 transition">
              Noida
            </button>
            <button className="inline-flex min-w-[140px] items-center justify-center rounded-full border border-[#022C3A]/15 bg-white px-7 py-3 text-sm font-semibold text-[#022C3A] shadow-sm hover:bg-slate-50 transition">
              Delhi NCR
            </button>
          </div>
        </section>
      </div>
    </section>
  );
}
