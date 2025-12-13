// Testimonials.jsx (dark, optimized & responsive)
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const testimonials = [
  {
    id: 1,
    initials: "AY",
    name: "Ankit Yadav",
    role: "Student",
    quote:
      "As a college student, I loved their pricing and fast turnaround. My screen was replaced within a day and the display quality is perfect.",
  },
  {
    id: 2,
    initials: "AV",
    name: "Aditi Verma",
    role: "Designer",
    quote:
      "My MacBook wouldn’t turn on at all. They did a chip-level repair and returned it working like new, with proper warranty. I recommend them to all my friends.",
  },
  {
    id: 3,
    initials: "KM",
    name: "Kunal Mehta",
    role: "Engineer",
    quote:
      "I had almost given up on recovering my project files. LaptopCare recovered my data safely and guided me on backup best practices.",
  },
  {
    id: 4,
    initials: "SK",
    name: "Simran Kaur",
    role: "Entrepreneur",
    quote:
      "They explained every repair option clearly, then suggested the most cost-effective one. The final bill had zero hidden charges.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-label="Client testimonials"
      className="bg-[#020617] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <header className="mb-10 sm:mb-14 text-center">
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-orange-400 uppercase">
            What Our Customers Say About Us
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight text-white">
            Discover What Our Clients Say.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Real feedback from people who trust our technicians for quick,
            affordable and transparent laptop &amp; MacBook repair services.
          </p>
        </header>

        {/* Slider Wrapper */}
        <div className="relative">
          {/* Left Arrow (hidden on mobile) */}
          <button
            className="swiper-button-prev-custom hidden md:flex absolute -left-6 lg:-left-10 top-1/2 -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 text-slate-200 hover:bg-slate-800 hover:text-white transition"
            aria-label="Previous testimonial"
          >
            ‹
          </button>

          {/* Right Arrow (hidden on mobile) */}
          <button
            className="swiper-button-next-custom hidden md:flex absolute -right-6 lg:-right-10 top-1/2 -translate-y-1/2 z-10 h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900/80 text-slate-200 hover:bg-slate-800 hover:text-white transition"
            aria-label="Next testimonial"
          >
            ›
          </button>

          <Swiper
            modules={[Pagination, Navigation]}
            spaceBetween={24}          // spacing between cards
            loop={false}               // lighter than loop=true
            centeredSlides={false}
            speed={600}
            grabCursor
            pagination={{ clickable: true }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 1.1 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-10"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.id}>
                <article className="mx-auto max-w-md rounded-3xl bg-slate-900/80 border border-slate-700/70 px-6 py-7 sm:px-7 sm:py-8 text-center shadow-[0_18px_50px_rgba(15,23,42,0.75)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(15,23,42,0.9)]">
                  {/* Avatar circle */}
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 via-red-500 to-pink-500 text-base sm:text-lg font-bold text-white shadow-md shadow-orange-500/40">
                    {item.initials}
                  </div>

                  {/* Name & role */}
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {item.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs uppercase tracking-wide text-orange-300">
                    {item.role}
                  </p>

                  {/* Quote */}
                  <blockquote className="mt-4">
                    <p className="text-sm sm:text-[15px] leading-relaxed text-slate-200">
                      {item.quote}
                    </p>
                  </blockquote>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
