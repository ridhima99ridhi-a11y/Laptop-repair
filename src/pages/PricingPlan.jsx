import React from "react";

export default function Pricing() {
  const plans = [
    {
      name: "Basic Care Plan",
      tag: null,
      highlighted: false,
      price: "₹299",
      billing: "/ per service",
      description:
        "Perfect for quick fixes and basic laptop issues with no hidden charges.",
      features: [
        "✓ Free laptop health checkup",
        "✓ Basic software troubleshooting",
        "✓ Virus & malware scan",
        "✓ Dust cleaning (external ports)",
        "✓ 7-day service support",
      ],
      cta: "Get a Free Quotation",
    },
    {
      name: "Standard Repair Plan",
      tag: "Most Popular",
      highlighted: true,
      price: "₹799",
      billing: "/ per service",
      description:
        "Best for common hardware and software problems with transparent pricing.",
      features: [
        "✓ Free laptop diagnostics",
        "✓ OS reset & optimization",
        "✓ Virus & malware removal",
        "✓ Basic chip-level repairs",
        "✓ Data backup (up to 50GB)",
        "✓ 1-month service warranty",
      ],
      cta: "Book a Repair Now",
    },
    {
      name: "Premium Care Plan",
      tag: null,
      highlighted: false,
      price: "₹1,299",
      billing: "/ per service",
      description:
        "Advanced laptop repair service package with priority support and warranty.",
      features: [
        "✓ Deep hardware inspection",
        "✓ Chip-level & motherboard repairs",
        "✓ Advanced data recovery support",
        "✓ Thermal paste & cooling service",
        "✓ Pickup & drop (selected areas)",
        "✓ 3-month service warranty",
      ],
      cta: "Get a Free Estimate",
    },
    {
      name: "Corporate Maintenance Plan",
      tag: null,
      highlighted: false,
      price: "₹1,999",
      billing: "/ month",
      description:
        "Ideal for offices & startups needing regular laptop maintenance plans.",
      features: [
        "✓ Preventive maintenance visits",
        "✓ On-site diagnostics & repair",
        "✓ Multi-device support for teams",
        "✓ Priority business support line",
        "✓ Security & backup consultations",
        "✓ Custom SLA & reporting",
      ],
      cta: "Get a Business Quote",
    },
  ];

  return (
    <section
      id="pricing"
      aria-label="Laptop repair pricing plans"
      className="bg-[#F5F7FA]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-16">
        <header className="text-center max-w-3xl mx-auto mb-12">
          <p className="inline-block text-xs font-semibold tracking-[0.2em] text-orange-500 uppercase mb-3">
            PRICING PACKAGE
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Get the Best Laptop Repair Service With Transparent Pricing
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Choose from our laptop repair service packages designed for students,
            professionals, and businesses. Every plan comes with clear
            pricing, no hidden charges, and a service warranty so you know your
            device is in safe hands.
          </p>
        </header>

        <div className="grid gap-6 md:gap-8 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan, index) => {
            const isHighlighted = plan.highlighted;

            return (
              <article
                key={plan.name}
                className={`relative flex flex-col h-full rounded-[2rem] border shadow-sm transition-transform duration-200 ${
                  isHighlighted
                    ? "bg-[#003049] text-white border-transparent shadow-xl scale-105 md:scale-105"
                    : "bg-white text-slate-900 border-slate-200 hover:shadow-lg hover:-translate-y-1"
                }`}
              >
                <div className="flex flex-col flex-1 p-6 sm:p-8 gap-4">
                  {plan.tag && (
                    <div className="flex justify-center">
                      <span className="inline-flex items-center rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold tracking-wide text-slate-900 uppercase">
                        {plan.tag}
                      </span>
                    </div>
                  )}

                  <div className="text-center mt-1">
                    <h3
                      className={`text-lg font-semibold mb-1 ${
                        isHighlighted ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm ${
                        isHighlighted ? "text-slate-100/80" : "text-slate-600"
                      }`}
                    >
                      {plan.description}
                    </p>
                  </div>

                  <div className="text-center mt-4 mb-2">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-3xl font-bold">{plan.price}</span>
                      <span
                        className={`text-xs sm:text-sm ${
                          isHighlighted ? "text-slate-100/80" : "text-slate-500"
                        }`}
                      >
                        {plan.billing}
                      </span>
                    </div>
                  </div>

                  <ul
                    className={`mt-3 space-y-2 text-sm ${
                      isHighlighted ? "text-slate-100/90" : "text-slate-600"
                    }`}
                  >
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span className="mt-[2px]">✅</span>
                        <span>{feature.replace("✓ ", "")}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                  <button
                    type="button"
                    className={`w-full rounded-full px-4 py-3 text-sm sm:text-base font-semibold tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                      isHighlighted
                        ? "bg-white text-[#003049] hover:bg-slate-100 focus-visible:ring-white focus-visible:ring-offset-[#003049]"
                        : "bg-[#FF3B30] text-white hover:bg-[#e6362c] focus-visible:ring-[#FF3B30] focus-visible:ring-offset-white"
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
