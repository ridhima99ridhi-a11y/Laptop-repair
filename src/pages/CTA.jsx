import React from "react";

export default function FreeDiagnosticCTA() {
  return (
    <section
      id="free-diagnostic"
      aria-label="Free laptop diagnostic call to action"
      className="relative w-full min-h-[85vh] overflow-hidden"   // Updated height
    >
      {/* Background image + overlay */}
      <div className="absolute inset-0">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/src/assets/images/diagnostic-bg.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-6xl items-center px-4 py-12 sm:px-6 lg:px-8">  
        <div className="flex w-full justify-center lg:justify-start">
          <div className="w-full max-w-3xl  rounded-3xl bg-slate-900/90 p-8 shadow-2xl shadow-black/40 backdrop-blur-lg sm:p-10">
            
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-amber-300">
              Get Started
            </p>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Let’s Get a Free Diagnostic of Your Laptop Today.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
              Book your{" "}
              <span className="font-semibold text-white">free device checkup</span>{" "}
              with our certified technicians. We offer{" "}
              <span className="font-semibold text-white">free laptop diagnostic</span>{" "}
              and honest consultation for all major laptop brands.
            </p>

            <button
              type="button"
              className="mt-6 inline-flex items-center rounded-full bg-red-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-red-600"
            >
              Get Started
            </button>

            <p className="mt-3 text-xs text-slate-300 sm:text-sm">
              No charges before you approve the repair — your{" "}
              <span className="font-semibold text-white">diagnostic</span> is free.
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
