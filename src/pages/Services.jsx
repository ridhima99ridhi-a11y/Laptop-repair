// src/sections/Services.jsx
export default function Services() {
  const services = [
    {
      title: "Screen Replacement",
      desc: "Broken, cracked or flickering screen replacement for all laptop brands.",
      icon: "💻",
    },
    {
      title: "Battery & Charging Issues",
      desc: "Fix battery draining, overheating, or charging port problems.",
      icon: "🔋",
    },
    {
      title: "Keyboard / Touchpad Repair",
      desc: "Non-working keys, touchpad issues or liquid damage fixes.",
      icon: "⌨️",
    },
    {
      title: "OS & Software Installation",
      desc: "Windows install, MS Office, antivirus, driver updates & optimisation.",
      icon: "🛠️",
    },
    {
      title: "Slow / Hanging System Fix",
      desc: "Speed optimisation, SSD upgrade and system performance tuning.",
      icon: "⚡",
    },
    {
      title: "Data Backup & Recovery",
      desc: "Recover deleted files, corrupted drives, and backup your important data.",
      icon: "📂",
    },
  ];

  return (
    <section
      id="services"
      aria-label="Laptop repair services"
      className="bg-white border-t border-gray-200"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6 py-16">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold uppercase tracking-[0.1em] text-amber-500">
            Our Services
          </h1>

          <h2 className="mt-2 text-3xl font-bold sm:text-4xl text-gray-900">
            Professional Laptop Repair
            <span className="text-red-500"> Services We Offer</span>
          </h2>

          <p className="mt-3 text-gray-600 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            From quick fixes to advanced chip-level repair — we handle all laptop & 
            desktop issues with genuine parts, expert technicians, and fast service.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-md hover:shadow-lg transition-all"
            >
              {/* Icon */}
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-2xl">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>

              {/* CTA */}
              <div className="mt-4">
                <a
                  href="#contact"
                  className="text-sm font-medium text-red-500 hover:text-red-600 transition-colors"
                >
                  Book Now →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-red-500 px-7 py-3 text-sm font-semibold text-white shadow-lg hover:bg-red-600 transition-colors"
          >
            Need Help? Book Your Service Now
          </a>
        </div>
      </div>
    </section>
  );
}
