import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    // Demo validation only. Replace with real authentication.
    if (email.trim() === "" || password.trim() === "") {
      setError("Please enter your email and password.");
      return;
    }

    // This is a demo login, not real account verification.
    alert("Login button clicked!");

    // Uncomment this line if you want to go to the home page.
    // navigate("/");
  };

  return (
    <main className="flex min-h-[calc(100vh-70px)] w-full items-center justify-center bg-gray-100 px-4 py-8 sm:px-6 sm:py-12">
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl sm:max-w-md sm:p-8 md:p-10">
        {/* Honda Logo */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-extrabold tracking-wide text-red-600 sm:text-4xl">
            HONDA
          </h1>

          <div className="mx-auto mt-2 h-1 w-16 rounded-full bg-red-600" />
        </div>

        {/* Heading */}
        <div className="mb-7 text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Login
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
            Welcome back! Please login to your account.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-gray-700 sm:text-base"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-600 focus:ring-4 focus:ring-red-100 sm:text-base"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-gray-700 sm:text-base"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 pr-20 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-red-600 focus:ring-4 focus:ring-red-100 sm:text-base"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 sm:text-sm"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 accent-red-600"
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={() =>
                alert(
                  "Please contact the administrator to reset your password.",
                )
              }
              className="text-sm font-semibold text-red-600 transition hover:text-red-700"
            >
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-red-600 py-3 font-bold text-white shadow-md transition duration-200 hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-200 active:scale-[0.99]"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <div className="mt-7 border-t border-gray-100 pt-5 text-center">
          <p className="text-xs text-gray-500 sm:text-sm">
            Honda Motorcycle Management
          </p>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-3 text-sm font-semibold text-red-600 transition hover:text-red-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    </main>
  );
}

export default Login;
