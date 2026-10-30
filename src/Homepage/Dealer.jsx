import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//Dealer/NCX_Honda-Dealer-Cambodia.jpg",
    title: "Honda Dealers",
    description: "Find your nearest Honda dealer in Cambodia.",
  },
  {
    image:
      "https://media.licdn.com/dms/image/v2/C4E1BAQEs8LXi44FWQg/company-background_10000/company-background_10000/0/1641689483382/southern_honda_powersports_cover?e=2147483647&v=beta&t=Kp8VNKJyA6NufAhOt-wZMDOtlTI3dSrhSlzR0OOb0FM",
    title: "Honda Showroom",
    description: "Explore Honda motorcycles and dealer services.",
  },
  {
    image:
      "https://s3-media0.fl.yelpcdn.com/bphoto/pfw1uRcl0J_eJwdGGkyE8w/l.jpg",
    title: "Honda Service",
    description: "Find a Honda dealer for your motorcycle needs.",
  },
];

const menuItems = [
  { name: "Kandal Province", path: "/kandal-province" },
  { name: "Kampong Cham Province", path: "/kpc-province" },
  { name: "Kratie Province", path: "/kt-province" },
  { name: "Phnom Penh", path: "/pp-province" },
  { name: "Siem Reap Province", path: "/sr-province" },
  { name: "Kampot Province", path: "/kp-province" },
];

const dealers = [
  {
    id: 1,
    name: "Honda Dealer - Kandal",
    province: "Kandal Province",
    path: "/kandal-province",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//Dealer/NCX_Honda-Dealer-Cambodia.jpg",
  },
  {
    id: 2,
    name: "Honda Dealer - Kampong Cham",
    province: "Kampong Cham Province",
    path: "/kpc-province",
    image:
      "https://media.licdn.com/dms/image/v2/C4E1BAQEs8LXi44FWQg/company-background_10000/company-background_10000/0/1641689483382/southern_honda_powersports_cover?e=2147483647&v=beta&t=Kp8VNKJyA6NufAhOt-wZMDOtlTI3dSrhSlzR0OOb0FM",
  },
  {
    id: 3,
    name: "Honda Dealer - Kratie",
    province: "Kratie Province",
    path: "/kt-province",
    image:
      "https://www.teammoto.com.au/assets/images/dealerships/Gold%20Coast%20Honda/IMG_3321-2_website.webp",
  },
  {
    id: 4,
    name: "Honda Dealer - Phnom Penh",
    province: "Phnom Penh",
    path: "/pp-province",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//Dealer/NCX_Honda-Dealer-Cambodia.jpg",
  },
  {
    id: 5,
    name: "Honda Dealer - Siem Reap",
    province: "Siem Reap Province",
    path: "/sr-province",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR12eTIjVuMICX1ayhojUHQycXul3RA9E8QAFR-UTjfMZg__d_ceX27TX4y&s=10",
  },
  {
    id: 6,
    name: "Honda Dealer - Kampot",
    province: "Kampot Province",
    path: "/kp-province",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCAtvdRmxTZovO7CpblsiF-lpYQZ_kXvPlCnkjiIVCXJ9iHz1yTL6IyyE&s=10",
  },
];

function Dealer() {
  const [current, setCurrent] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const navigate = useNavigate();

  // Automatically change slider images
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Filter dealers by location and search text
  const filteredDealers = dealers.filter((dealer) => {
    const matchesLocation =
      selectedLocation === "all" || dealer.path === selectedLocation;

    const matchesSearch =
      dealer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dealer.province.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesLocation && matchesSearch;
  });

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-neutral-50">
      <main className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-5 sm:py-8 lg:px-6 lg:py-10">
        {/* Page Heading */}
        <div className="mb-5 sm:mb-7">
          <h1 className="text-2xl font-bold text-neutral-900 sm:text-3xl lg:text-4xl">
            Honda Dealer Locations
          </h1>

          <p className="mt-2 text-sm text-neutral-500 sm:text-base">
            Find Honda dealers across Cambodia.
          </p>
        </div>

        {/* Image Slider */}
        <section className="relative mb-7 h-[220px] overflow-hidden rounded-xl bg-neutral-200 sm:h-[300px] sm:rounded-2xl md:mb-10 md:h-[400px]">
          <img
            key={slides[current].image}
            src={slides[current].image}
            alt={slides[current].title || "Honda dealer"}
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

          {/* Slider Text */}
          <div className="absolute bottom-8 left-4 right-4 text-white sm:bottom-12 sm:left-8 sm:right-8 md:bottom-16">
            <h2 className="text-2xl font-bold sm:text-4xl md:text-5xl">
              {slides[current].title}
            </h2>

            <p className="mt-2 max-w-xl text-sm sm:mt-3 sm:text-base md:text-lg">
              {slides[current].description}
            </p>
          </div>

          {/* Previous Button */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl text-neutral-900 shadow transition hover:bg-red-600 hover:text-white sm:left-4 sm:h-11 sm:w-11"
          >
            ‹
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl text-neutral-900 shadow transition hover:bg-red-600 hover:text-white sm:right-4 sm:h-11 sm:w-11"
          >
            ›
          </button>

          {/* Slider Indicators */}
          <div className="absolute bottom-3 right-4 flex gap-2 sm:bottom-5 sm:right-8">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  current === index ? "w-7 bg-red-600" : "w-2.5 bg-white/80"
                }`}
              />
            ))}
          </div>
        </section>

        {/* Search and Location Selection */}
        <section className="mb-7 rounded-2xl border border-neutral-100 bg-white p-4 shadow-md sm:mb-8 sm:rounded-3xl sm:p-6 lg:p-8">
          {/* Section Heading */}
          <div className="mb-5 flex items-start gap-3 sm:mb-6 sm:gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600 sm:h-14 sm:w-14 sm:rounded-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-6 w-6 sm:h-8 sm:w-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
                />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            </div>

            <div className="min-w-0">
              <h2 className="text-xl font-bold text-neutral-900 sm:text-2xl md:text-3xl">
                Select Location
              </h2>

              <p className="mt-1 text-sm text-neutral-500 sm:mt-2 sm:text-base">
                Choose a province to find Honda dealers near you.
              </p>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative mb-5 sm:mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500 sm:h-6 sm:w-6"
            >
              <circle cx="11" cy="11" r="7" />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m16 16 4 4"
              />
            </svg>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dealer or province..."
              aria-label="Search dealer or province"
              className="w-full rounded-xl border-2 border-neutral-200 bg-white py-3 pl-12 pr-4 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-red-600 focus:ring-4 focus:ring-red-100 sm:rounded-2xl sm:py-4 sm:pl-14 sm:text-base"
            />
          </div>

          {/* Location Buttons */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {/* All Locations */}
            <button
              type="button"
              onClick={() => setSelectedLocation("all")}
              className={`flex min-h-11 items-center gap-2 rounded-xl border-2 px-3 py-2.5 text-sm font-semibold transition sm:gap-3 sm:rounded-2xl sm:px-5 sm:py-4 sm:text-base ${
                selectedLocation === "all"
                  ? "border-red-600 bg-red-600 text-white shadow-md shadow-red-200"
                  : "border-neutral-200 bg-white text-neutral-900 hover:border-red-600 hover:bg-red-600 hover:text-white"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5 shrink-0 sm:h-6 sm:w-6"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
              All Locations
            </button>

            {/* Province Buttons */}
            {menuItems.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => setSelectedLocation(item.path)}
                className={`flex min-h-11 items-center gap-2 rounded-xl border-2 px-3 py-2.5 text-left text-sm font-semibold transition sm:gap-3 sm:rounded-2xl sm:px-5 sm:py-4 sm:text-base ${
                  selectedLocation === item.path
                    ? "border-red-600 bg-red-600 text-white shadow-md shadow-red-200"
                    : "border-neutral-200 bg-white text-neutral-900 hover:border-red-600 hover:bg-red-600 hover:text-white"
                }`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-5 w-5 shrink-0 sm:h-6 sm:w-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
                  />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>

                {item.name}
              </button>
            ))}
          </div>
        </section>

        {/* Dealer Cards Heading */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
          <h2 className="text-xl font-bold text-neutral-900 sm:text-2xl">
            Dealer Locations
          </h2>

          <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-semibold text-red-600">
            {filteredDealers.length} Dealers
          </span>
        </div>

        {/* Dealer Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {filteredDealers.map((dealer) => (
            <article
              key={dealer.id}
              className="min-w-0 overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={dealer.image}
                alt={dealer.name}
                loading="lazy"
                className="h-44 w-full bg-neutral-100 object-cover sm:h-48 lg:h-52"
              />

              <div className="p-4 sm:p-5">
                <h3 className="text-lg font-bold text-neutral-900 sm:text-xl">
                  {dealer.name}
                </h3>

                <p className="my-3 flex items-start gap-2 text-sm text-neutral-600 sm:text-base">
                  <span aria-hidden="true">📍</span>
                  <span>{dealer.province}</span>
                </p>

                <button
                  type="button"
                  onClick={() => navigate(dealer.path)}
                  className="w-full rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-200 sm:text-base"
                >
                  View Dealer
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* No Results */}
        {filteredDealers.length === 0 && (
          <div className="rounded-2xl bg-white px-4 py-12 text-center shadow-sm">
            <p className="text-lg font-semibold text-neutral-700">
              No dealers found.
            </p>

            <p className="mt-2 text-sm text-neutral-500">
              Try another dealer name or select a different province.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedLocation("all");
              }}
              className="mt-5 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Reset Search
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Dealer;
