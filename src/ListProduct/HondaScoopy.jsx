import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function HondaScoopy() {
  const navigate = useNavigate();

  const motorbikes = [
    {
      id: "M001",
      name: "Honda Scoopy Club12 2026",
      brand: "Honda",
      year: "2026",
      price: "$2,450",
      specs: "109.5 cc • eSP • Smart Key",
      picture:
        "https://www.ncxhonda.com/motorcycles/storage/app/uploads//Color_Chart/Club12_26/Scoopy26_Club12-Black.png",
      description:
        "Chic retro-modern fashion scooter featuring 12-inch wheels, iconic round LED headlight, and Honda Smart Key system.",
    },
    {
      id: "M002",
      name: "Honda Scoopy Prestige 2026",
      brand: "Honda",
      year: "2026",
      price: "$2,350",
      specs: "109.5 cc • eSP • PGM-FI",
      picture: "https://motosloan.com/attachments/shop_images/Prestige-Red.png",
      description:
        "Elegant Prestige edition with sophisticated emblem badges, digital-analog meter, and USB charger.",
    },
    {
      id: "M003",
      name: "Honda Scoopy Fashion 2026",
      brand: "Honda",
      year: "2026",
      price: "$2,200",
      specs: "109.5 cc • eSP • CBS",
      picture:
        "https://imgcdn.oto.com/medium/gallery/color/73/985/honda-scoopy-esp-color-525524.jpg",
      description:
        "Fashion-forward scooter equipped with Combined Brake System (CBS) and under-seat storage.",
    },
    {
      id: "M004",
      name: "Honda Scoopy Stylish 2026",
      brand: "Honda",
      year: "2026",
      price: "$2,300",
      specs: "109.5 cc • eSP • Automatic",
      picture:
        "https://shop-image.readyplanet.com/z2sMXUNgtlFoevnxt_wY4YKc1Q4=/500x500/3393fcd1b79e4ba1bdeb30c9344b2772",
      description:
        "Stylish urban scooter offering lightweight handling and convenient everyday transportation.",
    },
    {
      id: "M005",
      name: "Honda Scoopy Club12 2025",
      brand: "Honda",
      year: "2025",
      price: "$2,350",
      specs: "109.5 cc • Smart Key • eSP",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8doU_UzIJaxwr853RGPKHe82_9YPhCZl6co2jI6zuGeUXijPyyCnx-eMj&s=10",
      description:
        "Distinctive dual-tone styling with a premium brown seat and matching floor panel.",
    },
    {
      id: "M006",
      name: "Honda Scoopy Prestige 2025",
      brand: "Honda",
      year: "2025",
      price: "$2,250",
      specs: "109.5 cc • eSP • PGM-FI",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpmcaBipECiaVF9MZutG6ez5mc0XlUQ3kiiwLRcaBKaF1CXGVV0ZUPyZ5c&s=10",
      description:
        "Classic Prestige design made for comfortable city rides and everyday use.",
    },
    {
      id: "M007",
      name: "Honda Scoopy 2024",
      brand: "Honda",
      year: "2024",
      price: "$2,100",
      specs: "109.5 cc • eSP • Euro 5",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbmyonp25odAyvxdyqDD_GE-94rlaEbQpaVLOdDd0ocg&s=10",
      description:
        "Standard scooter featuring eSP engine technology, Idling Stop System, and a lightweight chassis.",
    },
    {
      id: "M008",
      name: "Honda Scoopy 2023",
      brand: "Honda",
      year: "2023",
      price: "$2,000",
      specs: "109.5 cc • eSP • CBS",
      picture:
        "https://i0.wp.com/www.kmxmotors.com/wp-content/uploads/2022/10/Honda-Scoopy-year-2023-5.png?fit=685%2C426&ssl=1?v=1665155729",
      description:
        "Comfortable scooter with a wide footboard and reliable everyday performance.",
    },
    {
      id: "M009",
      name: "Honda Scoopy 2023",
      brand: "Honda",
      year: "2023",
      price: "$1,950",
      specs: "109.5 cc • eSP • PGM-FI",
      picture:
        "https://i0.wp.com/www.kmxmotors.com/wp-content/uploads/2022/10/Honda-Scoopy-year-2023-3.png?fit=685%2C426&ssl=1?v=1665155719",
      description:
        "Popular city scooter known for fuel economy and convenient daily transportation.",
    },
    {
      id: "M010",
      name: "Honda Scoopy Club12 2023",
      brand: "Honda",
      year: "2023",
      price: "$2,100",
      specs: "109.5 cc • Smart Key",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPSYafuiNUXrS8EL-TVh01nVuXyuj1QyanzTx-6s9IcA&s=10",
      description:
        "Retro styling paired with keyless ignition and a distinctive wheel design.",
    },
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedMoto, setSelectedMoto] = useState(null);

  const years = ["All", ...new Set(motorbikes.map((moto) => moto.year))];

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

  const openDetails = (moto) => {
    setSelectedMoto(moto);
  };

  return (
    <main className="min-h-screen bg-neutral-100 px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <div className="mb-5 sm:mb-7">
          <Link
            to="/product"
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow transition hover:bg-red-600 sm:px-5"
          >
            <span>←</span> Back to Home
          </Link>
        </div>

        {/* Header */}
        <header className="mb-6 text-center sm:mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-red-600 sm:text-sm">
            Honda Collection
          </p>

          <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl md:text-4xl">
            Honda Scoopy Series
          </h1>

          <p className="mt-3 text-sm text-neutral-600 sm:text-base">
            Find your favorite Honda Scoopy model.
          </p>
        </header>

        {/* Search and Filter */}
        <section className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, ID, or specs..."
            aria-label="Search Honda Scoopy"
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

        {/* Results */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">
            Available Scoopy Models
          </h2>

          <span className="shrink-0 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            {filteredMotorbikes.length} models
          </span>
        </div>

        {/* Motorbike Cards */}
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
                        "https://placehold.co/600x400?text=Honda+Scoopy";
                    }}
                    className="h-full w-full object-contain transition duration-300 hover:scale-105"
                  />
                </div>

                {/* Content */}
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

                  {/* Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => openDetails(moto)}
                      className="rounded-xl border border-neutral-300 px-2 py-2.5 text-xs font-bold text-neutral-800 transition hover:border-neutral-900 hover:bg-neutral-100 sm:text-sm"
                    >
                      Details
                    </button>

                    <button
                      type="button"
                      onClick={() => openDetails(moto)}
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
              No Scoopy models found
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
              className="mt-4 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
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
            aria-labelledby="scoopy-modal-title"
            className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-4 sm:px-6">
              <h2
                id="scoopy-modal-title"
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
                      "https://placehold.co/600x400?text=Honda+Scoopy";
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

      {/* Note: Replace sample prices with confirmed shop prices. */}
    </main>
  );
}

export default HondaScoopy;
