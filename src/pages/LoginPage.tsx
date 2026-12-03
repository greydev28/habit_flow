
import { type SubmitEvent} from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Eye,
  EyeOff,
  Moon,
  Sun,
} from "lucide-react";

import { useLoginStore } from "../store/loginStore";
import { useThemeStore } from "../store/themeStore";
import logo from "../assets/logo.png";

export default function Login() {
  const {
    email,
    password,
    showPassword,
    keepSignedIn,
    loading,
    errors,
    setField,
    togglePassword,
    setKeepSignedIn,
    login,
  } = useLoginStore();

  const { darkMode, toggleTheme } = useThemeStore();

 
  const handleSubmit = async (
    e: SubmitEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    await login();
  };

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-300 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-[#f9f8ff] text-slate-900"
      }`}
    >
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 sm:px-16">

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

        {/* Theme Toggle */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          whileHover={{ rotate: 15 }}
          onClick={toggleTheme}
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

      {/* Main Content */}
      <main className="flex flex-1 items-center justify-center px-5 py-10">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`w-full max-w-[420px] rounded-xl border p-7 shadow-sm sm:p-8 ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white"
          }`}
        >

          {/* Heading */}
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-extrabold tracking-tight">
              Welcome back
            </h1>

            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Log in to check in on today's habits.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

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
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs font-semibold"
                >
                  Password
                </label>

                <Link
                  to="/PasswordRecovery"
                  className="text-[11px] font-semibold text-[#06265f] hover:underline dark:text-blue-400"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  autoComplete="current-password"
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
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-blue-900"
                >
                  {showPassword ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Keep me signed in */}
            <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <input
                type="checkbox"
                checked={keepSignedIn}
                onChange={(e) =>
                  setKeepSignedIn(e.target.checked)
                }
                className="h-3.5 w-3.5 cursor-pointer accent-[#06265f]"
              />

              Keep me signed in
            </label>

            {/* Login Button */}
            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className="flex w-full items-center justify-center rounded-lg bg-[#06265f] py-3 text-xs font-bold text-white transition hover:bg-blue-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Log in"}
            </motion.button>

          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />

            <span className="text-xs text-slate-500">
              OR
            </span>

            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
          </div>

          {/* Google Login */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              // Connect Google OAuth here.
              console.log("Google login clicked");
            }}
            className={`flex w-full items-center justify-center gap-2 rounded-lg border py-3 text-xs font-semibold transition hover:bg-slate-50 dark:hover:bg-slate-800 ${
              darkMode
                ? "border-slate-700"
                : "border-slate-200"
            }`}
          >
            {/* Google icon placeholder */}
            <span className="text-base font-extrabold text-blue-600">
              G
            </span>

            Continue with Google
          </motion.button>

          {/* Signup Link */}
          <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
            New to HabitFlow?{" "}

            <Link
              to="/SignUpPage"
              className="font-bold text-[#06265f] hover:underline dark:text-blue-400"
            >
              Create an account
            </Link>
          </p>

        </motion.div>

      </main>

      {/* Footer */}
      <footer className="px-5 pb-5 text-center text-[10px] text-slate-500">
        Protected by HabitFlow account security.
      </footer>

    </div>
  );
}
