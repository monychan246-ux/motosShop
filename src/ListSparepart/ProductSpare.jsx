import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const allProducts = [
  {
    id: 1,
    category: "oils",
    name: "Honda Genuine Engine Oil 4T 0.8L",
    price: "$11.47",
    originalPrice: null,
    rating: 5,
    reviews: 6,
    tag: "Oils & Lubricants",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Engine-Oil.png",
  },
  {
    id: 2,
    category: "oils",
    name: "IPONE X-Trem Chain Off-Road Spray 750ml",
    price: "$15.03",
    originalPrice: "$16.47",
    rating: 4,
    reviews: 3,
    tag: "Oils & Lubricants",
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
    tag: "Filters",
    image:
      "https://ph-live-01.slatic.net/p/154fb57a2469e5b33211834eac80a277.jpg",
  },
  {
    id: 4,
    category: "filters",
    name: "Hiflofiltro Premium Oil Filter - HF204",
    price: "$7.13",
    originalPrice: null,
    rating: 5,
    reviews: 1,
    tag: "Filters",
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
    tag: "Brakes",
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
    tag: "Engine & Clutch",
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
    tag: "Cooling & Belt",
    image:
      "https://www.ncxhonda.com/motorcycles/storage/app/uploads//spare_part/Honda_Drive-Belt.jpg",
  },
  {
    id: 8,
    category: "exhaust",
    name: "Honda Air Cleaner Element Assembly Filter",
    price: "$9.20",
    originalPrice: null,
    rating: 5,
    reviews: 4,
    tag: "Exhaust & Air",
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

const categories = [
  { id: "all", name: "All Items" },
  { id: "oils", name: "Oils" },
  { id: "filters", name: "Filters" },
  { id: "brakes", name: "Brakes" },
  { id: "engine", name: "Engine" },
  { id: "cooling", name: "Cooling" },
  { id: "exhaust", name: "Exhaust" },
  { id: "rims", name: "Rims & Tyres" },
  { id: "chassis", name: "Electrical" },
];

function ProductSpare() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [cartItems, setCartItems] = useState({});
  const [toastMessage, setToastMessage] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    let products = allProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      const search = searchQuery.toLowerCase().trim();

      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.tag.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });

    if (sortOrder === "low-high") {
      products.sort(
        (a, b) =>
          Number(a.price.replace("$", "")) - Number(b.price.replace("$", "")),
      );
    } else if (sortOrder === "high-low") {
      products.sort(
        (a, b) =>
          Number(b.price.replace("$", "")) - Number(a.price.replace("$", "")),
      );
    } else if (sortOrder === "name") {
      products.sort((a, b) => a.name.localeCompare(b.name));
    }

    return products;
  }, [selectedCategory, searchQuery, sortOrder]);

  const cartCount = Object.values(cartItems).reduce(
    (total, quantity) => total + quantity,
    0,
  );

  const cartTotal = allProducts.reduce((total, product) => {
    const price = Number(product.price.replace("$", ""));
    return total + price * (cartItems[product.id] || 0);
  }, 0);

  const handleAddToCart = (product) => {
    setCartItems((previous) => ({
      ...previous,
      [product.id]: (previous[product.id] || 0) + 1,
    }));

    setToastMessage(`${product.name} added to cart!`);

    // Clear the previous notification after a short delay.
    setTimeout(() => {
      setToastMessage("");
    }, 2500);
  };

  const clearFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortOrder("default");
  };

  return (
    <main className="relative min-h-screen bg-neutral-100 px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-4 left-3 right-3 z-[70] mx-auto flex max-w-md items-center gap-3 rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-3 text-sm text-white shadow-2xl sm:bottom-6 sm:left-auto sm:right-6"
        >
          <span className="text-lg">✅</span>
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="mx-auto max-w-7xl">
        {/* Navigation */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-7">
          <Link
            to="/spare-part"
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-teal-600 sm:px-5"
          >
            <span>←</span>
            Back to Categories
          </Link>

          {/* Cart Summary */}
          <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-3 py-2.5 shadow-sm sm:px-4">
            <span className="text-lg">🛒</span>

            <div>
              <p className="text-xs font-semibold text-neutral-700">
                Cart: {cartCount} items
              </p>
              <p className="text-xs text-teal-700">${cartTotal.toFixed(2)}</p>
            </div>
          </div>
        </div>

        {/* Header */}
        <header className="mb-6 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:mb-8 sm:p-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
            Moto Shop Management
          </p>

          <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl md:text-4xl">
            All Spare Parts Catalogue
          </h1>

          <p className="mt-2 text-sm text-neutral-500 sm:text-base">
            Find motorcycle spare parts and accessories for your needs.
          </p>

          <p className="mt-3 text-sm font-medium text-neutral-600">
            Showing {filteredProducts.length} of {allProducts.length} products
          </p>
        </header>

        {/* Search and Sorting */}
        <section className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search spare parts..."
            aria-label="Search spare parts"
            className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            aria-label="Sort products"
            className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          >
            <option value="default">Sort: Default</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>

          <button
            type="button"
            onClick={clearFilters}
            className="rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-200"
          >
            Clear Filters
          </button>
        </section>

        {/* Category Filters */}
        <section className="mb-7 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-bold text-neutral-800">
            Shop by Category
          </h2>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                aria-pressed={selectedCategory === category.id}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  selectedCategory === category.id
                    ? "bg-teal-600 text-white shadow"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </section>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-4"
              >
                {/* Image */}
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  aria-label={`View ${product.name}`}
                  className="mb-3 flex h-44 w-full items-center justify-center overflow-hidden rounded-xl bg-neutral-50 p-3 sm:h-48"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/500x400?text=Spare+Part";
                    }}
                    className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
                  />
                </button>

                {/* Product Details */}
                <div className="flex flex-1 flex-col">
                  <span className="mb-2 w-fit rounded-md border border-neutral-200 bg-neutral-100 px-2 py-1 text-[10px] font-medium text-neutral-600">
                    {product.tag}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="mb-3 min-h-[40px] text-left text-sm font-bold leading-snug text-neutral-800 transition hover:text-teal-600"
                  >
                    {product.name}
                  </button>

                  {/* Rating */}
                  <div className="mb-3 min-h-5 text-xs text-neutral-500">
                    {product.rating ? (
                      <span>
                        <span className="text-amber-400">
                          {"★".repeat(product.rating)}
                        </span>{" "}
                        ({product.reviews} reviews)
                      </span>
                    ) : (
                      <span>No reviews yet</span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="mb-4 mt-auto flex flex-wrap items-center gap-2 border-t border-neutral-100 pt-3">
                    <span className="text-lg font-extrabold text-neutral-900">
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
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 px-3 py-3 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-teal-600 active:scale-95 sm:text-sm"
                  >
                    <span>🛒</span>
                    Add to Cart
                    {cartItems[product.id] > 0 && (
                      <span className="rounded-full bg-white px-2 py-0.5 text-xs text-neutral-900">
                        {cartItems[product.id]}
                      </span>
                    )}
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-white px-4 py-14 text-center">
            <div className="mb-3 text-4xl">🔍</div>

            <h2 className="text-lg font-bold text-neutral-800">
              No products found
            </h2>

            <p className="mt-2 text-sm text-neutral-500">
              Try a different keyword or category.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              Show All Products
            </button>
          </div>
        )}

        {/* Cart Notice */}
        {cartCount > 0 && (
          <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-teal-200 bg-teal-50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-bold text-neutral-900">
                Your cart has {cartCount} item(s)
              </p>
              <p className="mt-1 text-sm text-neutral-600">
                Total: ${cartTotal.toFixed(2)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCartItems({})}
              className="rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-100"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 sm:p-5"
          onClick={() => setSelectedProduct(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="spare-product-title"
            className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-neutral-200 px-4 py-4 sm:px-6">
              <h2
                id="spare-product-title"
                className="text-lg font-bold text-neutral-900"
              >
                Product Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="rounded-lg px-3 py-1 text-2xl text-neutral-500 hover:bg-neutral-100 hover:text-red-600"
              >
                ×
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <div className="mb-4 flex h-48 items-center justify-center rounded-xl bg-neutral-50 p-4">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/500x400?text=Spare+Part";
                  }}
                  className="h-full w-full object-contain"
                />
              </div>

              <span className="rounded-md bg-neutral-100 px-2 py-1 text-xs text-neutral-600">
                {selectedProduct.tag}
              </span>

              <h3 className="mt-3 text-xl font-bold text-neutral-900">
                {selectedProduct.name}
              </h3>

              {selectedProduct.rating && (
                <p className="mt-2 text-sm text-neutral-500">
                  <span className="text-amber-400">
                    {"★".repeat(selectedProduct.rating)}
                  </span>{" "}
                  ({selectedProduct.reviews} reviews)
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="text-2xl font-extrabold text-teal-700">
                  {selectedProduct.price}
                </span>

                {selectedProduct.originalPrice && (
                  <span className="text-sm text-neutral-400 line-through">
                    {selectedProduct.originalPrice}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  handleAddToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="mt-5 w-full rounded-xl bg-teal-600 px-4 py-3 font-bold text-white transition hover:bg-teal-700"
              >
                🛒 Add to Cart
              </button>

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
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

export default ProductSpare;
