import React from "react";
import imageTopLeft from "../assets/images/value-top-left.jpg";
import imageTopRight from "../assets/images/value-top-right.jpg";
import imageBottomLeft from "../assets/images/value-bottom-left.jpg";

export default function ValueSection() {
  return (
    <section
      id="value"
      aria-label="Our laptop repair value and expertise"
      className="bg-[#F1F4F9]"
    >
      <div className="min-h-[100vh] flex items-center">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-16 lg:py-20">
          <div className="lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] lg:items-stretch lg:gap-16 xl:gap-20 gap-12">
            {/* LEFT COLUMN – IMAGE COLLAGE */}
            <div className="flex flex-col justify-center h-full">
              <div className="grid gap-4 sm:gap-5 lg:gap-7 sm:grid-cols-2">
                {/* images */}
                <figure className="relative overflow-hidden rounded-[2rem] shadow-[0_18px_45px_rgba(15,23,42,0.18)] bg-slate-200 aspect-[4/3]">
                  <img
                    src={imageTopLeft}
                    alt="Laptop technician carefully repairing a laptop motherboard"
                    className="h-full w-full object-cover"
                  />
                </figure>

                <figure className="relative overflow-hidden rounded-[2rem] shadow-[0_18px_45px_rgba(15,23,42,0.18)] bg-slate-200 aspect-[4/3]">
                  <img
                    src={imageTopRight}
                    alt="Close-up of laptop diagnostics and components"
                    className="h-full w-full object-cover"
                  />
                </figure>

                <figure className="relative overflow-hidden rounded-[2rem] shadow-[0_18px_45px_rgba(15,23,42,0.18)] bg-slate-200 aspect-[4/3]">
                  <img
                    src={imageBottomLeft}
                    alt="Customer receiving their repaired laptop with a smile"
                    className="h-full w-full object-cover"
                  />
                </figure>

                {/* Bottom-right quote card */}
                <article className="relative mt-2 sm:mt-3">
                  <div className="rounded-[2rem] bg-white px-7 py-6 sm:px-8 sm:py-7 shadow-[0_20px_55px_rgba(15,23,42,0.20)]">
                    <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-500 text-2xl leading-none">
                      &ldquo;
                    </div>
                    <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                      Expert Laptop &amp; Computer Repair Services – We revive
                      your tech with fast, reliable support so you can stay
                      focused on what matters most.
                    </p>
                  </div>
                </article>
              </div>
            </div>

            {/* RIGHT COLUMN – TEXT BLOCK */}
            <article className="flex flex-col justify-center h-full mt-10 lg:mt-0">
              <header className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="inline-block h-px w-10 rounded-full bg-orange-400" />
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">
                    Our Value
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight text-[#032B3A] max-w-2xl">
                  Our Expertise Enables Us To Diagnose And Resolve Laptop &amp;
                  Computer Repair Challenges Efficiently
                </h2>
              </header>

              <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                With years of experience handling thousands of devices across
                Delhi NCR, we know every technical issue—big or small—needs
                prompt and expert attention. Our team ensures accurate
                diagnosis, genuine repairs, and hassle-free service right at
                your doorstep, so you never have to worry about downtime.
              </p>

              <ul className="mt-6 space-y-3 sm:space-y-4">
                {/* bullets unchanged */}
                {/* ... */}
              </ul>

              {/* CTA Button */}
              <button
                className="mt-6 inline-flex items-center justify-center 
                bg-[#D62828] text-white font-semibold tracking-wide
                w-40 h-12 rounded-full
                shadow-md shadow-red-300/40
                hover:bg-[#c31f1f] transition-all duration-200"
              >
                LEARN MORE
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
