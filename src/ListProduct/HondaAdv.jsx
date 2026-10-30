import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const motorbikes = [
  {
    id: "M001",
    name: "Honda ADV 350",
    brand: "Honda",
    price: "$6,800",
    cc: "350",
    specs: "330 cc • eSP+ • HSTC",
    picture:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7sYJFfPSIwbgeYNBm3MA1ZbctYZy2sWfsxa5YQnJgHVOrJw2mXts_YHcX&s=10",
    description:
      "Mid-size adventure scooter featuring Honda Selectable Torque Control (HSTC), upside-down Showa forks, and long-travel suspension.",
  },
  {
    id: "M002",
    name: "Honda ADV 350 (Ocean Blue)",
    brand: "Honda",
    price: "$7,100",
    cc: "350",
    specs: "330 cc • ABS • Smart Key",
    picture:
      "https://enigmarentals.com/wp-content/plugins/vikrentcar/admin/resources/vthumb_honda-adv-350-ocean-blue-enigma-phuket-rawai.jpg",
    description:
      "Premium tourer with large under-seat storage, adjustable windscreen, full LCD display, and USB-C charging port.",
  },
  {
    id: "M003",
    name: "Honda ADV 350 Special",
    brand: "Honda",
    price: "$7,200",
    cc: "350",
    specs: "330 cc • eSP+ • ABS",
    picture:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT69gRwsn_Hv_Qx7ci0rBwJw4-_V4qG992baLIf_fSXsHfHqcpD-a3mbxI_&s=10",
    description:
      "Aggressive adventure design with dual LED headlights, Emergency Stop Signal, and all-terrain versatility.",
  },
  {
    id: "M004",
    name: "Honda ADV 160",
    brand: "Honda",
    price: "$3,900",
    cc: "160",
    specs: "156.9 cc • eSP+ 4V",
    picture:
      "https://powersports.honda.com/-/media/products/family/adv160/trims/trim-main/adv160/2027/2027-adv160-matte_black_metallic-1505x923.png",
    description:
      "Urban adventure scooter built with a 4-valve eSP+ engine, lower seat height, and Honda Selectable Torque Control.",
  },
  {
    id: "M005",
    name: "Honda ADV 350 (Matte Silver)",
    brand: "Honda",
    price: "$6,900",
    cc: "350",
    specs: "330 cc • eSP+ • HSTC",
    picture:
      "https://cdn.riderly.com/storage/media/img/bikes/honda__adv_350.png",
    description:
      "Refined adventure style with dual rear Showa reservoir shocks and effortless highway cruising stability.",
  },
  {
    id: "M006",
    name: "Honda ADV 160 (Matte Black)",
    brand: "Honda",
    price: "$4,100",
    cc: "160",
    specs: "156.9 cc • eSP+ • ABS",
    picture:
      "https://powersports.honda.com/-/media/products/family/adv160/trims/trim-main/adv160/2027/2027-adv160-matte_black_metallic-1505x923.png",
    description:
      "Sleek Matte Black edition with a 2-stage adjustable windscreen and tapered handlebars for control.",
  },
  {
    id: "M007",
    name: "Honda ADV 160 (Red Edition)",
    brand: "Honda",
    price: "$4,150",
    cc: "160",
    specs: "156.9 cc • eSP+ • CBS/ABS",
    picture:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGQzGi8pw5HGnQVXJAaQsswjaR_EYaaWwDac4UX2vUr988dez_h_Ty0G4&s=10",
    description:
      "Striking red adventure finish equipped with block-pattern tubeless tires and wave disc brakes.",
  },
  {
    id: "M008",
    name: "Honda ADV 160 (Pearl White)",
    brand: "Honda",
    price: "$4,200",
    cc: "160",
    specs: "156.9 cc • Smart Key",
    picture:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxzU-Lte0GK5xTPi49ureyaz6MdyZ1F3drpEfCULXkIg&s=10",
    description:
      "Comfortable ergonomic riding position, modern full-digital instrument panel, and Honda Smart Key System.",
  },
  {
    id: "M009",
    name: "Honda ADV 160 (Matte Grey)",
    brand: "Honda",
    price: "$4,100",
    cc: "160",
    specs: "156.9 cc • eSP+ Engine",
    picture:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoCX3Kl0US3e42mRd-uTbwGWlHxGK3YGzQh4OPkOKoaA&s=10",
    description:
      "Adventure-inspired design with under-seat storage and a comfortable riding position.",
  },
  {
    id: "M010",
    name: "Honda ADV 160 (ABS Variant)",
    brand: "Honda",
    price: "$4,300",
    cc: "160",
    specs: "156.9 cc • ABS • HSTC",
    picture:
      "https://boonsiewhonda.com.my/wp-content/uploads/2023/11/Front-Right-View-01.jpg",
    description:
      "Safety-focused variant featuring front ABS, Emergency Stop Signal (ESS), and PGM-FI.",
  },
];

function HondaAdv() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCC, setSelectedCC] = useState("all");
  const [selectedMoto, setSelectedMoto] = useState(null);
  const navigate = useNavigate();

  const filteredMotorbikes = motorbikes.filter((moto) => {
    const matchesSearch =
      moto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      moto.specs.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCC = selectedCC === "all" || moto.cc === selectedCC;

    return matchesSearch && matchesCC;
  });

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-neutral-100 px-3 py-6 sm:px-5 sm:py-8 lg:px-8 lg:py-12">
      <div className="mx-auto w-full max-w-7xl">
        {/* Back Button */}
        <div className="mb-5 sm:mb-6">
          <Link
            to="/product"
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm font-semibold text-white shadow transition hover:bg-red-600 sm:px-5"
          >
            <span>←</span>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <header className="mb-7 text-center sm:mb-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-red-600 sm:text-sm">
            Honda Motorcycle
          </p>

          <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl md:text-4xl">
            Honda ADV Series
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-neutral-600 sm:text-base">
            Explore Honda ADV adventure scooters and find a model that suits
            your needs.
          </p>
        </header>

        {/* Search and Filter */}
        <section className="mb-7 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm sm:mb-8 sm:p-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_200px]">
            {/* Search */}
            <div>
              <label
                htmlFor="moto-search"
                className="mb-2 block text-sm font-semibold text-neutral-700"
              >
                Search Motorcycle
              </label>

              <input
                id="moto-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Honda ADV..."
                className="w-full rounded-xl border border-neutral-300 px-4 py-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-red-600 focus:ring-4 focus:ring-red-100 sm:text-base"
              />
            </div>

            {/* CC Filter */}
            <div>
              <label
                htmlFor="cc-filter"
                className="mb-2 block text-sm font-semibold text-neutral-700"
              >
                Engine Size
              </label>

              <select
                id="cc-filter"
                value={selectedCC}
                onChange={(e) => setSelectedCC(e.target.value)}
                className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:border-red-600 focus:ring-4 focus:ring-red-100 sm:text-base"
              >
                <option value="all">All Models</option>
                <option value="160">160 cc Series</option>
                <option value="350">350 cc Series</option>
              </select>
            </div>
          </div>

          <p className="mt-4 text-sm text-neutral-500">
            Showing{" "}
            <span className="font-bold text-red-600">
              {filteredMotorbikes.length}
            </span>{" "}
            of {motorbikes.length} motorcycles
          </p>
        </section>

        {/* Motorcycle Grid */}
        {filteredMotorbikes.length > 0 ? (
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4 2xl:grid-cols-5">
            {filteredMotorbikes.map((moto) => (
              <article
                key={moto.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Image */}
                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-neutral-50 p-4 sm:h-56">
                  <span className="absolute left-3 top-3 rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white">
                    {moto.cc} cc Series
                  </span>

                  <img
                    src={moto.picture}
                    alt={moto.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-300 hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex-1">
                    <h2 className="text-base font-bold leading-snug text-neutral-900 sm:text-lg">
                      {moto.name}
                    </h2>

                    <p className="mt-2 text-xs font-semibold text-neutral-500 sm:text-sm">
                      {moto.specs}
                    </p>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-600">
                      {moto.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mb-4 mt-5 flex items-center justify-between gap-2 border-t border-neutral-100 pt-4">
                    <span className="text-sm text-neutral-500">Price</span>

                    <span className="text-xl font-extrabold text-red-600">
                      {moto.price}
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedMoto(moto)}
                      className="rounded-lg border border-neutral-300 px-2 py-3 text-xs font-semibold text-neutral-800 transition hover:border-red-600 hover:text-red-600 sm:text-sm"
                    >
                      Details
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedMoto(moto)}
                      className="rounded-lg bg-red-600 px-2 py-3 text-xs font-semibold text-white transition hover:bg-red-700 sm:text-sm"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="rounded-2xl bg-white px-4 py-12 text-center shadow-sm">
            <h2 className="text-lg font-bold text-neutral-800">
              No motorcycles found
            </h2>

            <p className="mt-2 text-sm text-neutral-500">
              Try another search or select all models.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCC("all");
              }}
              className="mt-5 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Motorcycle Details Modal */}
        {selectedMoto && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-6"
            onClick={() => setSelectedMoto(null)}
          >
            <section
              role="dialog"
              aria-modal="true"
              aria-labelledby="moto-modal-title"
              className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-neutral-100 p-4 sm:p-5">
                <h2
                  id="moto-modal-title"
                  className="text-lg font-bold text-neutral-900 sm:text-xl"
                >
                  Motorcycle Details
                </h2>

                <button
                  type="button"
                  onClick={() => setSelectedMoto(null)}
                  aria-label="Close details"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-xl hover:bg-neutral-200"
                >
                  ×
                </button>
              </div>

              <div className="p-4 sm:p-6">
                <div className="mb-4 flex h-48 items-center justify-center rounded-xl bg-neutral-50 p-3 sm:h-56">
                  <img
                    src={selectedMoto.picture}
                    alt={selectedMoto.name}
                    className="h-full w-full object-contain"
                  />
                </div>

                <h3 className="text-xl font-bold text-neutral-900">
                  {selectedMoto.name}
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  {selectedMoto.specs}
                </p>

                <p className="mt-4 text-sm leading-6 text-neutral-600">
                  {selectedMoto.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4">
                  <span className="text-sm text-neutral-500">Price</span>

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
                  className="mt-5 w-full rounded-xl bg-red-600 px-4 py-3 font-bold text-white transition hover:bg-red-700"
                >
                  Continue to Login
                </button>
              </div>
            </section>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-10 border-t border-neutral-200 pt-6 text-center sm:mt-12">
          <p className="text-sm text-neutral-500">
            Honda Motorcycle Management
          </p>

          <p className="mt-1 text-xs text-neutral-400">
            Motorcycle prices are sample listings and should be confirmed with
            the dealer.
          </p>
        </footer>
      </div>
    </main>
  );
}

export default HondaAdv;
