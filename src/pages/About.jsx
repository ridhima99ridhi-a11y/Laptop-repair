// src/sections/About.jsx
import mainImage from "../assets/images/about.jpg";
import smallImage from "../assets/images/avatar.jpg";

export default function About() {
  return (
    <section
      id="about"
      aria-label="About our laptop repair services"
      className="bg-white"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-3 sm:px-4 lg:px-6 py-16 lg:flex-row lg:items-start">
        {/* LEFT: IMAGE COLLAGE */}
        <div className="w-full mt-10 lg:w-1/2">
          <div className="mx-auto max-w-md lg:max-w-lg pb-10 lg:pb-24 lg:-ml-6 lg:relative">
            {/* Main image (mobile height fixed so it matches small image) */}
            <div className="overflow-hidden rounded-[2.5rem] bg-slate-200 shadow-xl h-64 sm:h-72 lg:h-auto">
              <img
                src={mainImage}
                alt="Laptop repair technician working on hardware"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Small image
                - Mobile: full width + same height as main image
                - Desktop: same old overlap positioning
            */}
            <div
              className="
                mt-6
                w-full
                rounded-[2rem] bg-white p-2 border border-slate-100 shadow-xl
                relative z-30
                h-64 sm:h-72
                lg:mt-0 lg:h-auto lg:w-72
                lg:absolute lg:-bottom-0 lg:-right-15
              "
            >
              <div className="overflow-hidden rounded-[1.7rem] h-full">
                <img
                  src={smallImage}
                  alt="Technician providing laptop support"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Contact card
                - Mobile: rectangular + FULL width (same as images)
                - Desktop: same overlap placement
            */}
            <div
              className="
                mt-6
                w-full
                rounded-xl bg-white px-6 py-5
                shadow-[0_18px_45px_rgba(15,23,42,0.18)] border border-slate-100
                relative z-40
                lg:mt-0 lg:w-60 lg:rounded-[1rem] lg:px-8 lg:py-10
                lg:absolute lg:bottom-15 lg:left-20
              "
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-500 text-lg">
                  📞
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    24×7 Quick Support
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    +91 99999 99999
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: CONTENT */}
        <div className="w-full lg:w-1/2 lg:pl-6 lg:pt-4">
          {/* Small label with line */}
          <div className="flex items-center gap-3">
            <span className="inline-block h-px w-10 rounded-full bg-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">
              Who We Are
            </span>
          </div>

          {/* Heading */}
          <h2 className="mt-2 text-1xl sm:text-4xl lg:text-4xl font-bold leading-tight text-slate-800">
            We’re Laptop Repair Experts
            <br />
            In Gurgaon, Noida &amp; Delhi NCR
          </h2>

          {/* Intro paragraphs */}
          <p className="mt-5 text-md sm:text-base leading-relaxed text-slate-600">
            At <span className="font-semibold">Unique System Solutions</span>, we
            specialise in providing professional, reliable and{" "}
            <span className="font-semibold">affordable laptop repair services</span>{" "}
            across Delhi NCR. With years of experience and a dedicated team of
            technicians, we ensure your laptop gets the best possible care –
            whether it’s a minor issue or a major motherboard fault.
          </p>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
            From screen replacements to chip-level repairs, our goal is to deliver{" "}
            <span className="font-semibold">
              quick, transparent and hassle-free service
            </span>{" "}
            using genuine parts, so your device stays fast, secure and reliable
            for work, study and everyday use.
          </p>

          {/* Bullet list */}
          <div className="mt-6 flex flex-col gap-4 border-l-2 border-slate-200 pl-6">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-500 text-xl">
                ✓
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-slate-900">
                  Trusted &amp; Experienced
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Thousands of laptops and desktops repaired successfully with
                  high repeat customers.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-orange-500 text-xl">
                ✓
              </div>
              <div>
                <p className="text-sm sm:text-base font-bold text-slate-900">
                  Customer-Centric Approach
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Honest diagnosis, clear pricing and fast turnaround so you’re
                  not without your device for long.
                </p>
              </div>
            </div>
          </div>

          {/* CTA button */}
          <div className="mt-8">
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-[#FF3B30] px-8 py-3 text-sm sm:text-base font-semibold text-white shadow-lg shadow-red-400/40 hover:bg-red-600 transition-colors"
            >
              Book a Service
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
