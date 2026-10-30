import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

function Kandal() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const dealers = [
    {
      id: 1,
      name: "Honda Dealer - Kandal",
      address: "Kandal Province, Cambodia",
      image:
        "https://www.ncxhonda.com/motorcycles/storage/app/uploads//Dealer/NCX_Honda-Dealer-Cambodia.jpg",
      description:
        "Explore Honda motorcycles and contact a local dealer in Kandal Province.",
      map: "https://www.google.com/maps/search/?api=1&query=Honda+dealer+Kandal+Cambodia",
    },
  ];

  const filteredDealers = useMemo(() => {
    return dealers.filter((dealer) =>
      `${dealer.name} ${dealer.address} ${dealer.description}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [search]);

  return (
    <main className="min-h-screen bg-neutral-950 px-4 py-6 text-white sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-8 border-b border-neutral-800 pb-6 sm:mb-10">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-red-500 sm:text-sm">
            Honda Cambodia
          </p>

          <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">
            Honda Dealers in Kandal Province
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-neutral-400 sm:text-base">
            Find Honda dealer information and explore motorcycle services in
            Kandal Province.
          </p>
        </header>

        {/* Search */}
        <div className="mb-8">
          <label
            htmlFor="dealer-search"
            className="mb-2 block text-sm font-semibold text-neutral-300"
          >
            Search Dealer
          </label>

          <input
            id="dealer-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dealer name or location..."
            className="w-full rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-3 text-sm text-white outline-none transition placeholder:text-neutral-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 sm:max-w-md sm:text-base"
          />
        </div>

        {/* Dealer Cards */}
        {filteredDealers.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDealers.map((dealer) => (
              <article
                key={dealer.id}
                className="group overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-red-600 hover:shadow-red-950/30"
              >
                <div className="relative overflow-hidden bg-neutral-800">
                  <img
                    src={dealer.image}
                    alt={dealer.name}
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="h-48 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-56"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-red-600 px-3 py-1 text-xs font-bold shadow">
                    Honda Dealer
                  </span>
                </div>

                <div className="flex flex-col gap-4 p-4 sm:p-5">
                  <h2 className="text-lg font-bold sm:text-xl">
                    {dealer.name}
                  </h2>

                  <p className="text-sm leading-6 text-neutral-400">
                    {dealer.description}
                  </p>

                  <p className="flex items-start gap-2 text-sm leading-6 text-neutral-300">
                    <span className="text-red-500">📍</span>
                    <span>{dealer.address}</span>
                  </p>

                  <a
                    href={dealer.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block rounded-xl bg-red-600 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 sm:text-base"
                  >
                    View on Google Maps ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900 px-4 py-12 text-center">
            <p className="text-lg font-bold">No dealers found</p>
            <p className="mt-2 text-sm text-neutral-400">
              Try searching with a different name or location.
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-5 rounded-lg bg-red-600 px-5 py-2.5 font-semibold transition hover:bg-red-700"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-8 rounded-xl border border-neutral-700 px-5 py-3 text-sm font-semibold transition hover:border-red-600 hover:bg-neutral-900 sm:text-base"
        >
          ← Back
        </button>
      </div>
    </main>
  );
}

export default Kandal;
