
import { type SubmitEvent } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Moon,
  Sun,
} from "lucide-react";

import { useAuthStore } from "../store/authStore";
import logo from "../assets/logo.png";
import { AnimatePresence, motion } from "motion/react";
import { useThemeStore } from "../store/themeStore";

export default function Signup() {
  const {
    fullName,
    email,
    password,
    showPassword,
    loading,
    errors,
    setField,
    togglePassword,
    signup,
  } = useAuthStore();

  const { darkMode, toggleTheme } = useThemeStore();
  const handleSubmit = async (
    e:  SubmitEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    await signup();
  };

  return (
    <div
      className={`relative flex min-h-screen flex-col transition-colors ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-[#f9f8ff] text-slate-900"
      }`}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-5 sm:px-16">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="HabitFlow"
            className="h-7 w-7 object-contain"
          />

          <span className="text-base font-bold tracking-tight">
            HabitFlow
          </span>
        </Link>

        <motion.button
  type="button"
  whileTap={{ scale: 0.85 }}
  whileHover={{ rotate: 15 }}
  onClick={() => toggleTheme()}
  aria-label="Toggle theme"
  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-yellow-400"
>
  <AnimatePresence mode="wait" initial={false}>
    <motion.span
      key={darkMode ? "sun" : "moon"}
      initial={{ rotate: -90, opacity: 0 }}
      animate={{ rotate: 0, opacity: 1 }}
      exit={{ rotate: 90, opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {darkMode ? (
        <Sun size={19} />
      ) : (
        <Moon size={19} />
      )}
    </motion.span>
  </AnimatePresence>
</motion.button>
</header>

      {/* Signup Form */}
      <main className="flex flex-1 items-center justify-center px-5 py-10">
        <div
          className={`w-full max-w-[420px] rounded-xl border p-7 shadow-sm sm:p-8 ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white"
          }`}
        >
          {/* Heading */}
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-extrabold tracking-tight">
              Create your account
            </h1>

            <p className="mt-2 text-xs text-slate-500">
              Start building daily momentum with HabitFlow.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-xs font-semibold"
              >
                Full name
              </label>

              <input
                id="fullName"
                type="text"
                placeholder="Maya Lin"
                autoComplete="name"
                value={fullName}
                onChange={(e) =>
                  setField("fullName", e.target.value)
                }
                className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/10 ${
                  darkMode
                    ? "border-slate-700 bg-slate-800 text-white placeholder:text-slate-500"
                    : "border-slate-200 bg-[#faf9ff] text-slate-800 placeholder:text-slate-400"
                }`}
              />

              {errors.fullName && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-semibold"
              >
                Email address
              </label>

              <input
                id="email"
                type="email"
                placeholder="maya.lin@habitflow.app"
                autoComplete="email"
                value={email}
                onChange={(e) =>
                  setField("email", e.target.value)
                }
                className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/10 ${
                  darkMode
                    ? "border-slate-700 bg-slate-800 text-white placeholder:text-slate-500"
                    : "border-slate-200 bg-[#faf9ff] text-slate-800 placeholder:text-slate-400"
                }`}
              />

              {errors.email && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-semibold"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) =>
                    setField("password", e.target.value)
                  }
                  className={`w-full rounded-lg border px-3 py-2.5 pr-11 text-sm outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/10 ${
                    darkMode
                      ? "border-slate-700 bg-slate-800 text-white placeholder:text-slate-500"
                      : "border-slate-200 bg-[#faf9ff] text-slate-800 placeholder:text-slate-400"
                  }`}
                />

                <button
                  type="button"
                  onClick={togglePassword}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-900"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>
              </div>

              <p className="mt-1.5 text-[11px] text-slate-500">
                Use at least 8 characters with a mix of letters and numbers.
              </p>

              {errors.password && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Create Account */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center rounded-lg bg-[#06265f] py-3 text-xs font-bold text-white transition hover:bg-blue-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Creating account..."
                : "Create account"}
            </button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />

            <span className="text-xs text-slate-500">
              OR
            </span>

            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* Google Signup */}
          <button
            type="button"
            onClick={() => {
              // Connect Google OAuth here.
              console.log("Google signup clicked");
            }}
            className={`flex w-full items-center justify-center gap-2 rounded-lg border py-3 text-xs font-semibold transition hover:bg-slate-50 ${
              darkMode
                ? "border-slate-700 hover:bg-slate-800"
                : "border-slate-200"
            }`}
          >
            <span className="text-base font-extrabold text-blue-600">
              G
            </span>

            Continue with Google
          </button>

          {/* Login */}
          <p className="mt-6 text-center text-xs text-slate-500">
            Already have an account?{" "}

            <Link
              to="/login"
              className="font-bold text-[#06265f] hover:underline"
            >
              Log in
            </Link>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-5 pb-5 text-center text-[10px] text-slate-500">
        By creating an account, you agree to HabitFlow's{" "}

        <Link to="/terms" className="underline">
          Terms of Service
        </Link>

        {" "}and{" "}

        <Link to="/privacy" className="underline">
          Privacy Policy
        </Link>.
      </footer>
    </div>
  );
}
