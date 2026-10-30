import React, { useRef, useState, useEffect } from "react";

// 1. Spare Parts Categories
const SparePartData = [
  {
    id: "all",
    name: "All Products",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Engine-Oil.png",
  },
  {
    id: "oils",
    name: "Oils & Lubricants",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Engine-Oil.png",
  },
  {
    id: "filters",
    name: "Filters",
    image:
      "https://ph-live-01.slatic.net/p/154fb57a2469e5b33211834eac80a277.jpg",
  },
  {
    id: "brakes",
    name: "Motorcycle Brakes",
    image:
      "https://cdn11.bigcommerce.com/s-xq5b6wwjc4/images/stencil/original/products/66642/56409/9537234_A0CG_00_01__74103.1774827267.jpg",
  },
  {
    id: "engine",
    name: "Motor, Clutch & Gearbox",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Brake-Shoe.png",
  },
  {
    id: "cooling",
    name: "Cooling System",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Drive-Belt.jpg",
  },
  {
    id: "exhaust",
    name: "Exhaust Systems",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Air-Cleaner.png",
  },
  {
    id: "rims",
    name: "Rims & Tyres",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWv_cDSkKv3fxBRnznOIsOVrx8M26CUDtzync5AC237Q&s=10",
  },
  {
    id: "drivetrain",
    name: "Drivetrain",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmjTYBQL3hQEJbqQ2zBcIIzD_BBPpFOoe7ElomORWoow&s=10",
  },
  {
    id: "chassis",
    name: "Chassis",
    image:
      "https://imagewebsite.astra-honda.com/uploads/hgp/thumbnail/battery-1.png",
  },
];

// 2. All Spare Parts
const allProducts = [
  {
    id: 1,
    category: "oils",
    name: "Honda Genuine Engine Oil 4T",
    price: "$11.47",
    originalPrice: null,
    rating: 5,
    reviews: 6,
    tag: "2 Colors",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Engine-Oil.png",
  },
  {
    id: 2,
    category: "oils",
    name: "IPONE X-Trem Chain Off-Road Spray",
    price: "$15.03",
    originalPrice: "$16.47",
    rating: null,
    reviews: null,
    tag: null,
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Engine-Oil.png",
  },
  {
    id: 3,
    category: "filters",
    name: "Hiflofiltro Oil Filter - HF650",
    price: "$6.86",
    originalPrice: null,
    rating: null,
    reviews: null,
    tag: null,
    image:
      "https://ph-live-01.slatic.net/p/154fb57a2469e5b33211834eac80a277.jpg",
  },
  {
    id: 4,
    category: "filters",
    name: "Hiflofiltro Oil Filter - HF204",
    price: "$7.13",
    originalPrice: null,
    rating: 5,
    reviews: 1,
    tag: null,
    image:
      "https://ph-live-01.slatic.net/p/154fb57a2469e5b33211834eac80a277.jpg",
  },
  {
    id: 5,
    category: "brakes",
    name: "Acerbis Rally Brush Hand Guard Spoiler",
    price: "$32.66",
    originalPrice: "$40.82",
    rating: 4,
    reviews: 3,
    tag: "New",
    image:
      "https://cdn11.bigcommerce.com/s-xq5b6wwjc4/images/stencil/original/products/66642/56409/9537234_A0CG_00_01__74103.1774827267.jpg",
  },
  {
    id: 6,
    category: "engine",
    name: "Honda Genuine Brake Shoe Set",
    price: "$14.50",
    originalPrice: null,
    rating: 5,
    reviews: 12,
    tag: null,
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Brake-Shoe.png",
  },
  {
    id: 7,
    category: "cooling",
    name: "Honda Genuine Drive Belt V-Belt",
    price: "$22.00",
    originalPrice: "$25.00",
    rating: 4,
    reviews: 8,
    tag: null,
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Drive-Belt.jpg",
  },
  {
    id: 8,
    category: "exhaust",
    name: "Honda Air Cleaner Element Assembly",
    price: "$9.20",
    originalPrice: null,
    rating: 5,
    reviews: 4,
    tag: null,
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Air-Cleaner.png",
  },
  {
    id: 9,
    category: "rims",
    name: "Tubeless Motorcycle Tyre 14 Inch Rear",
    price: "$28.00",
    originalPrice: null,
    rating: 5,
    reviews: 7,
    tag: "Rims & Tyres",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWv_cDSkKv3fxBRnznOIsOVrx8M26CUDtzync5AC237Q&s=10",
  },
  {
    id: 10,
    category: "chassis",
    name: "Honda Maintenance Free Battery 12V",
    price: "$19.50",
    originalPrice: "$22.00",
    rating: 5,
    reviews: 15,
    tag: "Electrical & Battery",
    image:
      "https://imagewebsite.astra-honda.com/uploads/hgp/thumbnail/battery-1.png",
  },
];

function SparePart() {
  const scrollRef = useRef(null);
  const toastTimerRef = useRef(null);

  const [activeCategory, setActiveCategory] = useState("all");
  const [cartItems, setCartItems] = useState({});
  const [toastMessage, setToastMessage] = useState("");

  // Clear toast timer when component unmounts
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Toast Notification
  const showToast = (message) => {
    setToastMessage(message);

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2500);
  };

  // Add product to cart
  const handleAddToCart = (product) => {
    setCartItems((previous) => ({
      ...previous,
      [product.id]: (previous[product.id] || 0) + 1,
    }));

    showToast(`Added ${product.name} to Cart`);
  };

  // Scroll category bar
  const scrollCategories = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction * 240,
        behavior: "smooth",
      });
    }
  };

  // Filter products
  const displayedProducts =
    activeCategory === "all"
      ? allProducts
      : allProducts.filter((product) => product.category === activeCategory);

  const cartCount = Object.values(cartItems).reduce(
    (total, quantity) => total + quantity,
    0,
  );

  const activeCategoryName =
    SparePartData.find((category) => category.id === activeCategory)?.name ||
    "All Spare Parts";

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-neutral-50">
      <div className="mx-auto w-full max-w-[1600px] px-3 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {/* Toast Notification */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-4 left-3 right-3 z-50 mx-auto flex max-w-md items-center gap-3 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-3 text-sm text-white shadow-2xl sm:bottom-6 sm:left-auto sm:right-6"
          >
            <span className="text-lg">✅</span>
            <span className="break-words">{toastMessage}</span>
          </div>
        )}

        {/* Page Heading and Cart */}
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[2px] text-teal-600 sm:text-sm">
              Honda Genuine Parts
            </p>

            <h1 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl md:text-4xl">
              Motorcycle Spare Parts
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-500 sm:text-base">
              Explore parts and accessories for your motorcycle.
            </p>
          </div>

          {/* Cart Counter */}
          <div className="flex w-fit items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 shadow-sm">
            <span className="text-lg" aria-hidden="true">
              🛒
            </span>
            <span>Items in Cart</span>

            <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-teal-600 px-2 text-xs font-bold text-white">
              {cartCount}
            </span>
          </div>
        </div>

        {/* Category Carousel */}
        <section aria-label="Spare part categories" className="mb-8 sm:mb-10">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">
              Shop by Category
            </h2>

            {/* Scroll Buttons: Tablet and Desktop */}
            <div className="hidden gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollCategories(-1)}
                aria-label="Scroll categories left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-xl text-neutral-800 shadow-sm transition hover:bg-neutral-900 hover:text-white"
              >
                ‹
              </button>

              <button
                type="button"
                onClick={() => scrollCategories(1)}
                aria-label="Scroll categories right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-xl text-neutral-800 shadow-sm transition hover:bg-neutral-900 hover:text-white"
              >
                ›
              </button>
            </div>
          </div>

          <div className="relative">
            <div
              ref={scrollRef}
              className="flex snap-x snap-mandatory items-start gap-4 overflow-x-auto scroll-smooth pb-4 sm:gap-5 lg:gap-6"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "#d4d4d4 transparent",
              }}
            >
              {SparePartData.map((item) => {
                const isActive = activeCategory === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveCategory(item.id)}
                    aria-pressed={isActive}
                    className="group flex w-[88px] shrink-0 snap-start flex-col items-center text-center sm:w-[105px]"
                  >
                    <span
                      className={`flex h-[76px] w-[76px] items-center justify-center rounded-full bg-white p-3 shadow-sm transition duration-300 group-hover:shadow-md sm:h-24 sm:w-24 sm:p-4 ${
                        isActive
                          ? "border-2 border-teal-600 ring-2 ring-teal-100"
                          : "border border-neutral-200"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </span>

                    <span
                      className={`mt-2 line-clamp-2 min-h-9 w-full text-xs font-semibold leading-4 sm:text-sm ${
                        isActive ? "text-teal-700" : "text-neutral-700"
                      }`}
                    >
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Products Heading */}
        <section>
          <div className="mb-5 flex flex-col gap-1 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-neutral-900 sm:text-2xl">
                {activeCategoryName}
              </h2>

              <p className="mt-1 text-sm text-neutral-500">
                {displayedProducts.length} products available
              </p>
            </div>
          </div>

          {/* Responsive Product Grid */}
          <div className="grid grid-cols-2 gap-3 min-[480px]:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {displayedProducts.map((product) => (
              <article
                key={product.id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl"
              >
                {/* Product Image */}
                <div className="relative flex h-32 items-center justify-center overflow-hidden bg-neutral-50 p-3 sm:h-44 sm:p-4 md:h-48">
                  {product.tag && (
                    <span className="absolute left-2 top-2 z-10 max-w-[85%] truncate rounded-md bg-white/95 px-2 py-1 text-[9px] font-semibold text-neutral-700 shadow-sm sm:left-3 sm:top-3 sm:text-[10px]">
                      {product.tag}
                    </span>
                  )}

                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Product Information */}
                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <h3 className="line-clamp-2 min-h-10 text-xs font-semibold leading-5 text-neutral-800 transition-colors group-hover:text-teal-600 sm:text-sm">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  {product.rating ? (
                    <div
                      className="mt-1 flex flex-wrap items-center gap-1 text-xs text-neutral-500"
                      aria-label={`${product.rating} out of 5 stars, ${product.reviews} reviews`}
                    >
                      <span className="text-amber-500">
                        {"★".repeat(product.rating)}
                      </span>
                      <span>({product.reviews})</span>
                    </div>
                  ) : (
                    <div className="mt-1 h-[18px]" />
                  )}

                  {/* Price */}
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-sm font-extrabold text-neutral-900 sm:text-base">
                      {product.price}
                    </span>

                    {product.originalPrice && (
                      <span className="text-xs text-neutral-400 line-through">
                        {product.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* Add to Cart */}
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-1 rounded-lg bg-neutral-900 px-2 py-2 text-[10px] font-bold uppercase tracking-wide text-white transition hover:bg-teal-600 active:scale-95 sm:text-xs"
                  >
                    <span aria-hidden="true">🛒</span>
                    <span>Add to Cart</span>
                    {cartItems[product.id] > 0 && (
                      <span className="rounded-full bg-white px-1.5 py-0.5 text-[9px] text-neutral-900">
                        {cartItems[product.id]}
                      </span>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Empty State */}
          {displayedProducts.length === 0 && (
            <div className="rounded-2xl border border-dashed border-neutral-300 bg-white px-4 py-12 text-center">
              <p className="text-lg font-semibold text-neutral-700">
                No products found
              </p>
              <p className="mt-2 text-sm text-neutral-500">
                Please choose another category.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default SparePart;
