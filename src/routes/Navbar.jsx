import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "PRODUCTS", path: "/product" },
    { name: "SERVICE", path: "/services" },
    { name: "SPARE PART", path: "/spare-part" },
    { name: "DEALERS", path: "/dealer" },
  ];

  const linkClass = ({ isActive }) =>
    `block py-2 text-base font-bold transition-colors duration-200 md:py-1 md:text-lg ${
      isActive
        ? "text-yellow-300 md:border-b-2 md:border-yellow-300"
        : "text-white hover:text-yellow-300"
    }`;

  return (
    <nav className="relative z-50 mx-auto mt-0 w-full rounded-b-2xl bg-blue-400 shadow-lg md:mt-3 md:w-[95%] lg:w-[90%] xl:w-[80%]">
      <div className="flex h-[70px] items-center justify-between px-4 sm:px-6 md:h-[80px]">
        {/* Logo */}
        <NavLink
          to="/product"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center"
        >
          <img
            src="https://img.magnific.com/premium-vector/sports-car-automotive-logo-design-template_600323-3434.jpg?semt=ais_hybrid&w=740&q=80"
            alt="Logo"
            className="h-11 w-11 rounded-full object-cover shadow-sm sm:h-12 sm:w-12"
          />
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-5 md:flex lg:gap-8 xl:gap-10">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass}>
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Login */}
        <div className="hidden md:block">
          <NavLink
            to="/login"
            className="text-lg font-bold text-white transition-colors hover:text-yellow-300"
          >
            Login
          </NavLink>
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-3 md:hidden">
          <NavLink
            to="/login"
            onClick={() => setIsOpen(false)}
            className="font-bold text-white hover:text-yellow-300"
          >
            Login
          </NavLink>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="rounded-lg p-2 text-white transition hover:bg-blue-500"
          >
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="h-7 w-7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="h-7 w-7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute left-0 top-full w-full rounded-b-2xl bg-blue-400 px-6 pb-5 pt-2 shadow-lg md:hidden">
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-sm font-bold transition ${
                    isActive
                      ? "bg-blue-500 text-yellow-300"
                      : "text-white hover:bg-blue-500 hover:text-yellow-300"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
