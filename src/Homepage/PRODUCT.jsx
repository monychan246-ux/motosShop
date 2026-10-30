import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image:
      "https://motosloan.com/attachments/banners/bdc956e1e9d31536aafe852814bfe592.jpg",
    title: "Honda Motorcycle",
    description: "Discover your perfect ride with Honda.",
  },
  {
    image:
      "https://motosloan.com/attachments/banners/69b329432f8c182eb4b794c62989e805.jpg",
    title: "Ride Your Dream",
    description: "Experience comfort, style, and performance.",
  },
  {
    image:
      "https://motosloan.com/attachments/banners/2be0c8bb849da08b528cc882ca81141c.jpg",
    title: "Explore The Road",
    description: "Find the motorcycle that matches your lifestyle.",
  },
];

const menuItems = [
  ["Honda Dream", "/honda-dream"],
  ["Honda Beat", "/honda-beat"],
  ["Honda ZOOMER-X", "/honda-zoomerx"],
  ["Honda ADV", "/honda-adv"],
  ["Honda PCX", "/honda-pcx"],
  ["Honda Scoopy", "/honda-scoopy"],
];

const motorcycles = [
  {
    name: "Honda Dream 2026",
    path: "/honda-dream",
    image:
      "https://motosloan.com/attachments/shop_images/1759287399/Civilize-Blue.png",
    detail: "124.8 cc • 4-Speed",
    description:
      "Iconic motorcycle featuring luxury golden decals and excellent fuel efficiency.",
  },
  {
    name: "Honda Beat",
    path: "/honda-beat",
    image:
      "https://www.wahanahonda.com/assets/upload/berita/BERITA_1532415365_63cc37d0b8de5afe945dd5af7778231f.png",
    detail: "110 cc • Automatic",
    description:
      "Compact commuter scooter built for effortless daily travel and low maintenance costs.",
  },
  {
    name: "Honda Scoopy 2026",
    path: "/honda-scoopy",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//Color_Chart/Club12_26/Scoopy26_Club12-Black.png",
    detail: "109.5 cc • eSP • Smart Key",
    description:
      "Chic retro-modern scooter featuring 12-inch wheels, a round LED headlight, and Honda Smart Key.",
  },
];

function Product() {
  const [isOpen, setIsOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const dropdownRef = useRef(null);

  // Close ComboBox when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  // Auto-play slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((previous) => (previous + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((previous) => (previous + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((previous) => (previous - 1 + slides.length) % slides.length);
  };

  // Search motorcycle names
  const filteredMenuItems = menuItems.filter(([name]) =>
    name.toLowerCase().includes(searchTerm.toLowerCase().trim()),
  );

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-neutral-100">
      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl px-3 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {/* Search ComboBox */}
        <div className="relative mb-6 sm:mb-8" ref={dropdownRef}>
          <div
            onClick={() => setIsOpen(true)}
            className="flex w-full max-w-[320px] cursor-pointer items-center justify-between rounded-xl bg-neutral-900 px-4 py-3 text-white shadow-md transition hover:bg-neutral-800 sm:w-72"
          >
            <input
              type="text"
              placeholder={
                selectedItem ? selectedItem[0] : "Select all product..."
              }
              value={searchTerm}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setIsOpen(true);
                setSelectedItem(null);
              }}
              onClick={(event) => event.stopPropagation()}
              onFocus={() => setIsOpen(true)}
              aria-label="Search motorcycle"
              aria-expanded={isOpen}
              className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-white outline-none placeholder:text-neutral-400 sm:text-base"
            />

            <svg
              className={`ml-3 h-4 w-4 shrink-0 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
              viewBox="0 0 10 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.46967 5.46967C0.762563 5.17678 1.23744 5.17678 1.53033 5.46967L5 8.93934L8.46967 5.46967C8.76256 5.17678 9.23744 5.17678 9.53033 5.46967C9.82322 5.76256 9.82322 6.23744 9.53033 6.53033L5.53033 10.5303C5.23744 10.8232 4.76256 10.8232 4.46967 10.5303L0.46967 6.53033C0.176777 6.23744 0.176777 5.76256 0.46967 5.46967Z"
                fill="currentColor"
              />
            </svg>
          </div>

          {/* Dropdown List */}
          {isOpen && (
            <div className="absolute left-0 top-full z-30 mt-2 max-h-60 w-full max-w-[320px] overflow-y-auto rounded-xl border border-neutral-200 bg-white py-2 shadow-2xl">
              {filteredMenuItems.length > 0 ? (
                filteredMenuItems.map(([name, path]) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={() => {
                      setSelectedItem([name, path]);
                      setSearchTerm("");
                      setIsOpen(false);
                    }}
                    className="block px-5 py-3 text-sm font-medium text-neutral-700 transition hover:bg-red-50 hover:pl-7 hover:text-red-600"
                  >
                    {name}
                  </Link>
                ))
              ) : (
                <div className="px-5 py-3 text-sm text-neutral-400">
                  No items found
                </div>
              )}
            </div>
          )}
        </div>

        {/* Hero Slider */}
        <section className="relative isolate overflow-hidden rounded-2xl bg-neutral-900 shadow-xl sm:rounded-3xl">
          {/* Slider Images */}
          {slides.map((slide, index) => (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-700 ${
                index === current ? "z-0 opacity-100" : "-z-10 opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover"
                fetchPriority={index === 0 ? "high" : "auto"}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/5" />
            </div>
          ))}

          {/* Slider Text */}
          <div className="relative z-10 flex min-h-[280px] flex-col justify-end p-5 sm:min-h-[400px] sm:p-8 md:min-h-[460px] md:p-12 lg:min-h-[540px] lg:p-16">
            <div className="max-w-xl text-white">
              <h1 className="text-2xl font-extrabold tracking-tight drop-shadow-md sm:text-4xl md:text-5xl lg:text-6xl">
                {slides[current].title}
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-neutral-200 drop-shadow sm:text-base md:text-lg">
                {slides[current].description}
              </p>
            </div>
          </div>

          {/* Previous Button */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-xl font-bold text-neutral-900 shadow-lg transition hover:bg-red-600 hover:text-white sm:left-4 sm:h-11 sm:w-11 md:left-5 md:h-12 md:w-12"
          >
            ‹
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-xl font-bold text-neutral-900 shadow-lg transition hover:bg-red-600 hover:text-white sm:right-4 sm:h-11 sm:w-11 md:right-5 md:h-12 md:w-12"
          >
            ›
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-5">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={current === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  current === index
                    ? "w-7 bg-red-600 sm:w-8"
                    : "w-2.5 bg-white/70 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </section>

        {/* Section Title */}
        <section className="mt-8 sm:mt-12">
          <div className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 sm:text-sm">
                Find Your Ride
              </p>

              <h2 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl md:text-4xl">
                Our Motorcycles
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-neutral-500">
              Explore our motorcycle collection and find the ride that suits
              you.
            </p>
          </div>

          {/* Motorcycle Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {motorcycles.map((moto) => (
              <article
                key={moto.name}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl"
              >
                {/* Motorcycle Image */}
                <div className="flex h-48 items-center justify-center overflow-hidden bg-neutral-50 p-5 sm:h-56 sm:p-6">
                  <img
                    src={moto.image}
                    alt={moto.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Motorcycle Details */}
                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <h3 className="text-lg font-bold text-neutral-900 sm:text-xl">
                    {moto.name}
                  </h3>

                  <span className="mt-2 w-fit rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-neutral-700">
                    {moto.detail}
                  </span>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600">
                    {moto.description}
                  </p>

                  <Link
                    to={moto.path}
                    className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700 active:scale-95"
                  >
                    View Details
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      {/* Responsive Footer */}
      <footer className="mt-10 border-t border-neutral-300 bg-white px-5 py-8 text-black sm:mt-16 sm:px-8 sm:py-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12">
          {/* Customer Care */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-neutral-900 sm:mb-6">
              Customer Care
            </h3>

            <ul className="space-y-3 text-sm text-neutral-500">
              <li>
                <a
                  href="#help-center"
                  className="transition hover:text-red-600"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a
                  href="#find-a-store"
                  className="transition hover:text-red-600"
                >
                  Find a Store
                </a>
              </li>
              <li>
                <a
                  href="#privacy-policy"
                  className="transition hover:text-red-600"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#return-exchange"
                  className="transition hover:text-red-600"
                >
                  Return &amp; Exchange
                </a>
              </li>
              <li>
                <a
                  href="#membership-benefits"
                  className="transition hover:text-red-600"
                >
                  Membership &amp; Benefits
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-neutral-900 sm:mb-6">
              Get in Touch
            </h3>

            <ul className="space-y-3 text-sm text-neutral-500">
              <li>
                <a
                  href="tel:+85581999716"
                  className="transition hover:text-red-600"
                >
                  +855 81 999 716 (Smart)
                </a>
              </li>

              <li>
                <a
                  href="tel:+85561330330"
                  className="transition hover:text-red-600"
                >
                  +855 61 330 330 (Cellcard)
                </a>
              </li>

              <li>
                <a
                  href="mailto:customer.care@Hondakh.com"
                  className="break-all transition hover:text-red-600"
                >
                  customer.care@Hondakh.com
                </a>
              </li>

              <li>
                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-red-600"
                >
                  Honda (Telegram)
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-neutral-900 sm:mb-6">
              Follow Us
            </h3>

            <ul className="space-y-3 text-sm text-neutral-500">
              <li>
                <a href="#facebook" className="transition hover:text-red-600">
                  Facebook
                </a>
              </li>

              <li>
                <a href="#instagram" className="transition hover:text-red-600">
                  Instagram
                </a>
              </li>

              <li>
                <a href="#tiktok" className="transition hover:text-red-600">
                  TikTok
                </a>
              </li>

              <li>
                <a href="#youtube" className="transition hover:text-red-600">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mx-auto mt-8 max-w-7xl border-t border-neutral-200 pt-5 text-center text-xs text-neutral-500 sm:mt-10 sm:text-sm">
          © {new Date().getFullYear()} Honda Motorcycle. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Product;
