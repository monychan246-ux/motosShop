import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function HondaPcx() {
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("All");
  const [selectedMoto, setSelectedMoto] = useState(null);

  const motorbikes = [
    {
      id: "M001",
      name: "Honda PCX150 2022",
      year: "2022",
      brand: "Honda",
      price: "$3,650",
      specs: "149 cc • eSP • Automatic",
      picture:
        "https://www.webbikeworld.com/wp-content/uploads/2022/05/2022-honda-pcx.jpg",
      description:
        "Premium touring maxi-scooter featuring sleek bodywork, Honda Smart Key, and smooth riding performance.",
    },
    {
      id: "M002",
      name: "Honda PCX160 2022 (ABS)",
      year: "2022",
      brand: "Honda",
      price: "$3,800",
      specs: "156.9 cc • eSP+ 4V • ABS",
      picture:
        "https://premiumbikes.ph/wp-content/uploads/2023/12/Honda-pcx160-abs-2.png",
      description:
        "PCX model featuring a 4-valve eSP+ engine, front ABS, and Honda Selectable Torque Control (HSTC).",
    },
    {
      id: "M003",
      name: "Honda PCX160 2026",
      year: "2026",
      brand: "Honda",
      price: "$4,400",
      specs: "156.9 cc • eSP+ • PGM-FI",
      picture:
        "https://www.ncxhonda.com/motorcycles/storage/app/uploads/360/WW125AT-CA/3.jpg",
      description:
        "Modern design with LED lighting, a digital instrument cluster, and refined body contours.",
    },
    {
      id: "M004",
      name: "Honda PCX160 2026",
      year: "2026",
      brand: "Honda",
      price: "$4,200",
      specs: "156.9 cc • eSP+ • HSTC",
      picture:
        "https://img.autofun.co.id/file/814aef4160b9431baa9c40cc89e737e9.jpg",
      description:
        "Comfortable metropolitan scooter with under-seat storage and convenient everyday features.",
    },
    {
      id: "M005",
      name: "Honda PCX160 2026 (Black)",
      year: "2026",
      brand: "Honda",
      price: "$4,350",
      specs: "156.9 cc • Smart Key • ABS",
      picture:
        "https://www.honda.com.br/motos/sites/hda/files/2025-08/visao-da-lateral-direita-da-moto-honda-pcx-preta.webp",
      description:
        "Black styling with premium details, comfortable seating, and a modern appearance.",
    },
    {
      id: "M006",
      name: "Honda PCX160 2026",
      year: "2026",
      brand: "Honda",
      price: "$4,300",
      specs: "156.9 cc • eSP+ Engine",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm4KcWM9pPS-O9HfJ0v7dQd7DAqQon3GJoHoDoBvmdIQquQH9MPp0Csrg&s=10",
      description:
        "Comfort-focused scooter designed for fuel efficiency and smooth everyday rides.",
    },
    {
      id: "M007",
      name: "Honda PCX125 2025",
      year: "2025",
      brand: "Honda",
      price: "$3,500",
      specs: "125 cc • eSP+ • Euro 5",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXYJ2qr-whGzXXO_ZCrqHN_ZQWdSfsf-cDHRrP3-7G3k_rB8aSDOQd7g9c&s=10",
      description:
        "Compact 125 cc variant featuring modern styling and an efficient engine.",
    },
    {
      id: "M008",
      name: "Honda PCX160 2025",
      year: "2025",
      brand: "Honda",
      price: "$4,100",
      specs: "156.9 cc • eSP+ • CBS",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTybNq2X6IpBHGOiuv5yAYrKoAOWPdnpiMZx8aROWpFGA&s=10",
      description:
        "Ergonomic design and a protective front cowl for comfortable daily commuting.",
    },
    {
      id: "M009",
      name: "Honda PCX125 2025",
      year: "2025",
      brand: "Honda",
      price: "$3,600",
      specs: "125 cc • eSP+ • PGM-FI",
      picture:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzSvAk5fYE2u7XTboqDKmXOVCewKVwKPblgi6w6oVt0A&s=10",
      description:
        "Executive-style scooter with smooth power delivery and practical everyday performance.",
    },
    {
      id: "M010",
      name: "Honda PCX160 2025",
      year: "2025",
      brand: "Honda",
      price: "$4,250",
      specs: "156.9 cc • ABS • HSTC",
      picture: "https://motortrade.com.ph/wp-content/uploads/2026/08/6.png",
      description:
        "Model listed with safety features including ABS and traction control. Confirm specifications with the dealer.",
    },
  ];

  const years = ["All", ...new Set(motorbikes.map((moto) => moto.year))].sort(
    (a, b) => {
      if (a === "All") return -1;
      if (b === "All") return 1;
      return Number(b) - Number(a);
    },
  );

  const filteredMotorbikes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return motorbikes.filter((moto) => {
      const matchesSearch =
        moto.name.toLowerCase().includes(query) ||
        moto.id.toLowerCase().includes(query) ||
        moto.specs.toLowerCase().includes(query);

      const matchesYear = selectedYear === "All" || moto.year === selectedYear;

      return matchesSearch && matchesYear;
    });
  }, [searchQuery, selectedYear]);

  return (
    <main className="min-h-screen bg-neutral-100 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            to="/product"
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-red-600 sm:px-5"
          >
            <span>←</span>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <header className="mb-7 text-center sm:mb-9">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-red-600">
            Honda Collection
          </p>

          <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl lg:text-4xl">
            Honda PCX Series
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-neutral-600 sm:text-base">
            Explore Honda PCX models and compare their features, prices, and
            engine specifications.
          </p>
        </header>

        {/* Search and Filter */}
        <section className="mb-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400">
              🔍
            </span>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Honda PCX..."
              aria-label="Search Honda PCX motorcycles"
              className="w-full rounded-xl border border-neutral-300 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />
          </div>

          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            aria-label="Filter by model year"
            className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year === "All" ? "All Model Years" : year}
              </option>
            ))}
          </select>
        </section>

        {/* Results Heading */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">
            Available Motorcycles
          </h2>

          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-600 shadow-sm">
            {filteredMotorbikes.length} bikes
          </span>
        </div>

        {/* Responsive Grid */}
        {filteredMotorbikes.length > 0 ? (
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
            {filteredMotorbikes.map((moto) => (
              <article
                key={moto.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Image */}
                <div className="flex h-48 items-center justify-center overflow-hidden bg-neutral-50 p-4 sm:h-52">
                  <img
                    src={moto.picture}
                    alt={moto.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/600x400?text=Honda+PCX";
                    }}
                    className="h-full w-full object-contain transition duration-300 hover:scale-105"
                  />
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex-1">
                    <div className="mb-2 flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold leading-snug text-neutral-900">
                        {moto.name}
                      </h3>

                      <span className="shrink-0 rounded-md bg-red-50 px-2 py-1 text-[10px] font-bold text-red-600">
                        {moto.year}
                      </span>
                    </div>

                    <p className="mb-2 text-xs font-semibold text-neutral-500">
                      {moto.specs}
                    </p>

                    <p className="mb-4 text-sm leading-5 text-neutral-600">
                      {moto.description}
                    </p>
                  </div>

                  {/* Price and Buttons */}
                  <div className="mt-auto border-t border-neutral-100 pt-3">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs text-neutral-500">Price</span>

                      <span className="text-lg font-extrabold text-neutral-900">
                        {moto.price}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedMoto(moto)}
                        className="rounded-lg border border-neutral-300 px-2 py-2.5 text-xs font-bold text-neutral-800 transition hover:border-neutral-900 hover:bg-neutral-100"
                      >
                        Details
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedMoto(moto)}
                        className="rounded-lg bg-neutral-900 px-2 py-2.5 text-xs font-bold text-white transition hover:bg-red-600"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-white px-4 py-12 text-center">
            <p className="text-lg font-bold text-neutral-800">
              No motorcycles found
            </p>

            <p className="mt-2 text-sm text-neutral-500">
              Try another search or choose a different year.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedYear("All");
              }}
              className="mt-4 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedMoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4"
          onClick={() => setSelectedMoto(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="pcx-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
              <h2
                id="pcx-modal-title"
                className="text-lg font-bold text-neutral-900"
              >
                Motorcycle Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedMoto(null)}
                aria-label="Close details"
                className="rounded-lg px-3 py-1 text-2xl text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
              >
                ×
              </button>
            </div>

            <div className="p-5">
              <div className="mb-4 flex h-48 items-center justify-center rounded-xl bg-neutral-50 p-4">
                <img
                  src={selectedMoto.picture}
                  alt={selectedMoto.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="text-xl font-extrabold text-neutral-900">
                {selectedMoto.name}
              </h3>

              <p className="mt-2 text-sm text-neutral-500">
                Product ID: {selectedMoto.id}
              </p>

              <p className="mt-2 text-sm text-neutral-600">
                {selectedMoto.specs}
              </p>

              <p className="mt-3 text-sm leading-6 text-neutral-600">
                {selectedMoto.description}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-neutral-200 pt-4">
                <span className="text-sm text-neutral-500">Listed Price</span>

                <span className="text-2xl font-extrabold text-red-600">
                  {selectedMoto.price}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedMoto(null);
                  navigate("/login");
                }}
                className="mt-5 w-full rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Continue to Login
              </button>

              <p className="mt-3 text-center text-xs leading-5 text-neutral-500">
                Prices are sample listings. Confirm the actual price and
                specifications with the dealer.
              </p>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default HondaPcx;
