import React from "react";
import { Link } from "react-router-dom";

function Services() {
  const slide = {
    image:
      "https://www.shutterstock.com/image-photo/workshop-personnel-checking-honda-motorbike-260nw-2362658369.jpg",
    title: "Service Motorcycle",
    description:
      "Professional motorcycle maintenance and repair services to keep your Honda running smoothly.",
  };

  const services = [
    {
      title: "Periodical Maintenance",
      description:
        "Engine oil change, engine system checks, suspension system checks, and electrical system checks.",
      icon: "🔧",
    },
    {
      title: "General and Heavy Repairing",
      description:
        "Professional inspection and repair to help keep your motorcycle working properly.",
      icon: "🛠️",
    },
    {
      title: "Warranty Repairing",
      description:
        "Get assistance with eligible motorcycle repairs under the applicable warranty terms.",
      icon: "🛡️",
    },
  ];

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-white">
      {/* Hero Banner */}
      <section className="mx-auto w-full max-w-7xl px-3 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <div className="relative isolate overflow-hidden rounded-2xl bg-neutral-900 shadow-xl sm:rounded-3xl">
          {/* Background Image */}
          <img
            src={slide.image}
            alt="Motorcycle mechanic providing maintenance"
            className="absolute inset-0 -z-20 h-full w-full object-cover"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />

          {/* Hero Content */}
          <div className="flex min-h-[280px] items-center px-5 py-10 sm:min-h-[380px] sm:px-8 sm:py-12 md:min-h-[460px] md:px-12 lg:min-h-[540px] lg:px-16">
            <div className="max-w-xl text-white">
              <p className="mb-3 text-xs font-bold uppercase tracking-[2px] text-blue-400 sm:text-sm sm:tracking-[3px]">
                Welcome to Honda
              </p>

              <h1 className="text-2xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                {slide.title}
              </h1>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-200 sm:text-base md:text-lg">
                {slide.description}
              </p>

              <Link
                to="/product-spare"
                className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-red-700 active:scale-95 sm:px-6 sm:text-base"
              >
                Explore Spare Parts
                <span className="ml-2" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Introduction */}
      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="mb-8 max-w-3xl sm:mb-10">
          <p className="text-xs font-bold uppercase tracking-[2px] text-red-600 sm:text-sm">
            Professional Care
          </p>

          <h2 className="mt-2 text-2xl font-extrabold leading-tight text-neutral-900 sm:text-3xl md:text-4xl">
            Motorcycle Services
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8">
            <p>
              Your motorcycle's performance and safety rely on consistent,
              professional care. Proper maintenance protects your investment,
              improves performance, helps prevent costly breakdowns, and
              contributes to a cleaner environment.
            </p>

            <p>
              Visit an NCX Authorized Honda Motorcycle Repair Shop, where
              skilled technicians use Honda genuine parts to provide diagnostics
              and repairs at fair prices.
            </p>

            <p>
              Follow the recommended maintenance schedule and visit an
              authorized repair shop to help keep your motorcycle running
              properly.
            </p>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-2xl">
                {service.icon}
              </div>

              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-600">
                Service 0{index + 1}
              </p>

              <h3 className="text-lg font-bold leading-snug text-neutral-900 sm:text-xl">
                {service.title}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-7 text-neutral-600 sm:text-base">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        {/* Spare Parts Banner */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl bg-neutral-900 p-5 text-white sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold sm:text-2xl">
              Looking for Honda Spare Parts?
            </h3>

            <p className="mt-2 text-sm leading-6 text-neutral-300 sm:text-base">
              Explore our spare parts page to find products for your motorcycle.
            </p>
          </div>

          <Link
            to="/product-spare"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 active:scale-95 sm:text-base"
          >
            View Spare Parts →
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Services;
