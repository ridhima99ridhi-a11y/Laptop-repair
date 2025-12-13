// src/sections/ContactSection.jsx
import React from "react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-label="Contact LaptopCare support team"
      className="bg-[#F3F6FB] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* FLEX WRAPPER: column on mobile, row on desktop */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:gap-12">
          {/* LEFT COLUMN – INTRO + CONTACT INFO */}
          <div className="lg:w-5/12 flex flex-col justify-between">
            <div>
              {/* Label + heading */}
              <div className="flex items-center gap-3">
                <span className="inline-block h-px w-10 rounded-full bg-orange-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-500">
                  Contact Us
                </span>
              </div>

              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[40px] font-bold leading-tight text-[#032B3A] max-w-xl">
                Let’s Talk About Your Laptop Issue Today.
              </h2>

              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-lg">
                Share a few details about your device and the problem you’re
                facing. Our technician will reach out with the best solution,
                estimated cost, and time to repair — with no hidden charges.
              </p>
            </div>

            {/* Contact quick options card */}
            <div className="mt-7 rounded-3xl bg-[#022C3A] px-6 py-6 sm:px-7 sm:py-7 text-slate-50 shadow-lg shadow-slate-900/40">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                Prefer to talk directly?
              </p>
              <p className="mt-2 text-lg sm:text-xl font-semibold">
                Get instant support on call or WhatsApp.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {/* Phone */}
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/70 text-amber-300 text-base">
                    📞
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-slate-300">
                      Call Us
                    </p>
                    <p className="text-sm sm:text-base font-semibold">
                      +91 98765 43210
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      10 AM – 8 PM, all 7 days
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 text-base">
                    💬
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wide text-slate-300">
                      WhatsApp
                    </p>
                    <p className="text-sm sm:text-base font-semibold">
                      +91 99999 99999
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Send photos / videos of issue
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="mt-5 border-t border-slate-700/60 pt-4">
                <p className="text-[11px] uppercase tracking-wide text-slate-400">
                  Email Support
                </p>
                <p className="text-sm sm:text-base font-medium">
                  support@laptopcare.com
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN – CONTACT FORM */}
          <div className="lg:w-7/12">
            <div className="h-full rounded-3xl bg-white px-6 py-7 sm:px-8 sm:py-9 shadow-lg shadow-slate-900/10 border border-slate-100 flex flex-col">
              <h3 className="text-lg sm:text-xl font-semibold text-[#032B3A]">
                Share Your Device Details
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Fill this quick form and we’ll get back within{" "}
                <span className="font-semibold text-slate-600">
                  15–30 minutes
                </span>{" "}
                during working hours.
              </p>

              <form className="mt-6 space-y-5 flex-1">
                {/* Name + Phone */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-medium text-slate-700"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="text-xs font-medium text-slate-700"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                      placeholder="+91 98xxx xxxxx"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs font-medium text-slate-700"
                  >
                    Email (optional)
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                    placeholder="you@example.com"
                  />
                </div>

                {/* Device + Service Type */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="deviceType"
                      className="text-xs font-medium text-slate-700"
                    >
                      Device Type
                    </label>
                    <select
                      id="deviceType"
                      name="deviceType"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                    >
                      <option value="">Select device</option>
                      <option>Laptop (Windows)</option>
                      <option>MacBook</option>
                      <option>Desktop PC</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="serviceType"
                      className="text-xs font-medium text-slate-700"
                    >
                      Service Needed
                    </label>
                    <select
                      id="serviceType"
                      name="serviceType"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                    >
                      <option value="">Select service</option>
                      <option>Screen / Display Issue</option>
                      <option>Battery / Charging Issue</option>
                      <option>Slow / Hanging System</option>
                      <option>Data Recovery</option>
                      <option>Other Hardware / Software Issue</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-medium text-slate-700"
                  >
                    Describe the issue
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:bg-white focus:border-[#FF3B30] focus:ring-2 focus:ring-[#FF3B30]/20"
                    placeholder="Example: Laptop not turning on, beeping sound after power cut, etc."
                  />
                </div>

                {/* Note + button */}
                <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] sm:text-xs text-slate-500 max-w-xs">
                    By submitting, you agree to be contacted via call or
                    WhatsApp regarding your service request.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex justify-center whitespace-nowrap rounded-full bg-[#FF3B30] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-red-400/40 transition hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B30] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
