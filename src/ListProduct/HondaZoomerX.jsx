import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function HondaZoomerX() {
  const navigate = useNavigate();

  const motorbikes = [
    {
      id: "M001",
      name: "Honda Zoomer-X 2013",
      brand: "Honda",
      year: "2013",
      price: "$2,650",
      specs: "108 cc • Automatic PGM-FI",
      picture:
        "https://global-fs.webike-cdn.net/moto_img/cg/3/2896/L_64b86acd4d422d96dde2b8fe6a.jpg",
      description:
        "First-generation Zoomer-X featuring inverted front forks, a distinctive naked design, and an under-seat side-opening compartment.",
    },
    {
      id: "M002",
      name: "Honda Zoomer-X 2022",
      brand: "Honda",
      year: "2022",
      price: "$2,200",
      specs: "108 cc • ESP Engine • PGM-FI",
      picture: "https://bikesphuket.com/images/bikes/honda-zoomer-x.webp",
      description:
        "Zoomer-X with a digital speedometer, distinctive frame, and convenient city maneuverability.",
    },
    {
      id: "M003",
      name: "Honda Zoomer-X 2019",
      brand: "Honda",
      year: "2019",
      price: "$2,400",
      specs: "108 cc • Automatic PGM-FI",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTg3J7bWPvBPhnWEDr7hX-U2nzw3OpuksWTBM4WRZqppfz4mXFXwOEGVE&s=10",
      description:
        "Bold scooter design featuring upside-down front suspension, a Combi-Brake System, and rugged styling.",
    },
    {
      id: "M004",
      name: "Honda Zoomer-X 2020",
      brand: "Honda",
      year: "2020",
      price: "$2,000",
      specs: "108 cc • ESP Engine",
      picture:
        "https://imgcdn.zigwheels.co.th/large/gallery/color/90/1681/honda-zoomer-x-color-567660.jpg",
      description:
        "Street scooter with a unique frame design and fuel-injected engine.",
    },
    {
      id: "M005",
      name: "Honda Zoomer-X 2020",
      brand: "Honda",
      year: "2020",
      price: "$2,200",
      specs: "108 cc • Automatic PGM-FI",
      picture:
        "https://www.ncxhonda.com/motorcycles/storage/app/uploads/360/zoomer-x/Honda_ZoomerX360-3.jpg",
      description:
        "Stylish Zoomer-X with a metallic finish, durable construction, and convenient everyday performance.",
    },
    {
      id: "M006",
      name: "Honda Zoomer-X 2019",
      brand: "Honda",
      year: "2019",
      price: "$2,200",
      specs: "108 cc • Automatic",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnnQ0X57BfWF41wS9ijE1XhrFwLzZd9jIO4WYwrpaZ-1EqhZvaWZfHNVo&s=10",
      description:
        "Versatile urban scooter designed for easy handling and everyday commuting.",
    },
    {
      id: "M007",
      name: "Honda Zoomer-X 2019 (Green)",
      brand: "Honda",
      year: "2019",
      price: "$1,900",
      specs: "108 cc • Automatic PGM-FI",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa5-kerkptEihD2GF4S6NL7LVOSj_k_KMA2XbLE8vlNvB5wwVuht8_WyE1&s=10",
      description:
        "Eye-catching green color with fuel injection technology and automatic transmission.",
    },
    {
      id: "M008",
      name: "Honda Zoomer-X 2021",
      brand: "Honda",
      year: "2021",
      price: "$1,900",
      specs: "108 cc • ESP Engine",
      picture:
        "https://motosloan.com/attachments/shop_images/1702783854/%E1%9E%80%E1%9F%92%E1%9E%9A%E1%9E%A0%E1%9E%98.png",
      description:
        "Comfortable seating position and suspension designed for everyday city travel.",
    },
    {
      id: "M009",
      name: "Honda Zoomer-X 2019",
      brand: "Honda",
      year: "2019",
      price: "$1,900",
      specs: "108 cc • Automatic PGM-FI",
      picture:
        "https://i.pinimg.com/564x/42/04/28/420428e3013b142aae62ab50ac00356f.jpg",
      description:
        "A distinctive Zoomer-X model suitable for daily transportation and personal customization.",
    },
    {
      id: "M010",
      name: "Honda Zoomer-X 2018",
      brand: "Honda",
      year: "2018",
      price: "$1,900",
      specs: "108 cc • Automatic",
      picture:
        "https://e7.pngegg.com/pngimages/564/34/png-clipart-honda-zoomer-car-scooter-motorcycle-honda-custom-motorcycle-vehicle.png",
      description:
        "Classic Zoomer-X styling with shock absorbers and a minimalist street scooter design.",
    },
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedMoto, setSelectedMoto] = useState(null);

  const years = [
    "All",
    ...[...new Set(motorbikes.map((moto) => moto.year))].sort(
      (a, b) => Number(b) - Number(a),
    ),
  ];

  const filteredMotorbikes = useMemo(() => {
    return motorbikes.filter((moto) => {
      const search = searchQuery.toLowerCase().trim();

      const matchesSearch =
        moto.name.toLowerCase().includes(search) ||
        moto.id.toLowerCase().includes(search) ||
        moto.specs.toLowerCase().includes(search);

      const matchesYear = selectedYear === "All" || moto.year === selectedYear;

      return matchesSearch && matchesYear;
    });
  }, [searchQuery, selectedYear]);

  return (
    <main className="min-h-screen bg-neutral-100 px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back to Home */}
        <div className="mb-5 sm:mb-7">
          <Link
            to="/product"
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-red-600 sm:px-5"
          >
            <span>←</span>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <header className="mb-6 text-center sm:mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-red-600 sm:text-sm">
            Honda Collection
          </p>

          <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl md:text-4xl">
            Honda Zoomer-X Series
          </h1>

          <p className="mt-3 text-sm text-neutral-600 sm:text-base">
            Explore Honda Zoomer-X models and find your favorite.
          </p>
        </header>

        {/* Search and Filter */}
        <section className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, product ID, or specs..."
            aria-label="Search Honda Zoomer-X"
            className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            aria-label="Filter by year"
            className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year === "All" ? "All Years" : year}
              </option>
            ))}
          </select>
        </section>

        {/* Results Heading */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">
            Available Zoomer-X Models
          </h2>

          <span className="shrink-0 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            {filteredMotorbikes.length} models
          </span>
        </div>

        {/* Motorbike Grid */}
        {filteredMotorbikes.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {filteredMotorbikes.map((moto) => (
              <article
                key={moto.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Image */}
                <div className="relative flex h-48 items-center justify-center bg-neutral-50 p-4 sm:h-52">
                  <span className="absolute left-3 top-3 rounded-lg bg-neutral-900 px-2.5 py-1 text-xs font-semibold text-white">
                    {moto.year}
                  </span>

                  <img
                    src={moto.picture}
                    alt={moto.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/600x400?text=Honda+Zoomer-X";
                    }}
                    className="h-full w-full object-contain transition duration-300 hover:scale-105"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex-1">
                    <p className="mb-1 text-xs font-medium text-neutral-400">
                      Product ID: {moto.id}
                    </p>

                    <h3 className="mb-2 text-base font-bold leading-snug text-neutral-900">
                      {moto.name}
                    </h3>

                    <p className="mb-3 text-xs font-medium text-neutral-500">
                      {moto.specs}
                    </p>

                    <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-neutral-600">
                      {moto.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mb-3 flex items-center justify-between gap-2 border-t border-neutral-100 pt-3">
                    <span className="text-sm text-neutral-500">Price</span>

                    <span className="text-lg font-extrabold text-red-600">
                      {moto.price}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedMoto(moto)}
                      className="rounded-xl border border-neutral-300 px-2 py-2.5 text-xs font-bold text-neutral-800 transition hover:border-neutral-900 hover:bg-neutral-100 sm:text-sm"
                    >
                      Details
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedMoto(moto)}
                      className="rounded-xl bg-neutral-900 px-2 py-2.5 text-xs font-bold text-white transition hover:bg-red-600 sm:text-sm"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-white px-4 py-12 text-center">
            <p className="text-lg font-bold text-neutral-800">
              No Zoomer-X models found
            </p>

            <p className="mt-2 text-sm text-neutral-500">
              Try another name, product ID, or year.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedYear("All");
              }}
              className="mt-4 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Details / Buy Now Modal */}
      {selectedMoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-5"
          onClick={() => setSelectedMoto(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="zoomer-modal-title"
            className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-4 sm:px-6">
              <h2
                id="zoomer-modal-title"
                className="text-lg font-bold text-neutral-900"
              >
                Motorcycle Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedMoto(null)}
                aria-label="Close details"
                className="rounded-lg px-3 py-1 text-2xl text-neutral-500 hover:bg-neutral-100 hover:text-red-600"
              >
                ×
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <div className="mb-4 flex h-48 items-center justify-center rounded-xl bg-neutral-50 p-4">
                <img
                  src={selectedMoto.picture}
                  alt={selectedMoto.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/600x400?text=Honda+Zoomer-X";
                  }}
                  className="h-full w-full object-contain"
                />
              </div>

              <p className="mb-1 text-xs font-medium text-neutral-400">
                Product ID: {selectedMoto.id}
              </p>

              <h3 className="text-xl font-bold text-neutral-900">
                {selectedMoto.name}
              </h3>

              <p className="mt-2 text-sm text-neutral-500">
                {selectedMoto.specs}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {selectedMoto.description}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-neutral-200 pt-4">
                <span className="text-sm text-neutral-500">Price</span>

                <span className="text-2xl font-extrabold text-red-600">
                  {selectedMoto.price}
                </span>
              </div>

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="mt-5 w-full rounded-xl bg-red-600 px-4 py-3 font-bold text-white transition hover:bg-red-700"
              >
                Continue to Login
              </button>

              <button
                type="button"
                onClick={() => setSelectedMoto(null)}
                className="mt-2 w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100"
              >
                Continue Shopping
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default HondaZoomerX;
