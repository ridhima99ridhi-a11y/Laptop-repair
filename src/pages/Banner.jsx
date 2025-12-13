// src/sections/PartnerBanner.jsx
import React from "react";
import bannerImg from "../assets/images/banner.jpg";

export default function PartnerBanner() {
  return (
    <section
      id="partner"
      aria-label="Business partnership banner"
      className="relative w-full overflow-hidden"
    >
      {/* Banner Height: mobile smaller, desktop bigger */}
      <div className="relative min-h-[42vh] sm:min-h-[52vh] lg:min-h-[70vh] flex items-center justify-center">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url(${bannerImg})` }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-10 bg-orange-300/90" />
            <p className="text-[10px] sm:text-xs font-semibold tracking-[0.35em] text-orange-300 uppercase">
              PARTNERSHIP
            </p>
            <span className="h-px w-10 bg-orange-300/90" />
          </div>

          <h2 className="text-white font-extrabold leading-tight text-[22px] sm:text-3xl md:text-4xl">
            “Partner With Us Today And
            <br className="hidden sm:block" />
            Unlock Exclusive Business Deals &amp;
            <br className="hidden sm:block" />
            Offers!”
          </h2>
        </div>
      </div>
    </section>
  );
}
