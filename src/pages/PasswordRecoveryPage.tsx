
import {  type SubmitEvent} from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Moon,
  Sun,
  RotateCcw,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

import { useResetPasswordStore } from "../store/passwardRecoveryStore";
import { useThemeStore } from "../store/themeStore";
import logo from "../assets/logo.png";

export default function ForgotPassword() {
  const {
    email,
    loading,
    success,
    error,
    setEmail,
    sendResetLink,
  } = useResetPasswordStore();

  const { darkMode, toggleTheme } = useThemeStore();
  const handleSubmit = async (
    e: SubmitEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    await sendResetLink();
  };

  return (
    <div
      className={`flex min-h-screen flex-col transition-colors duration-300 ${
        darkMode
          ? "dark bg-slate-950 text-white"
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

        {/* Animated Theme Toggle */}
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

          {/* Reset Icon */}
          <div className="mb-2 flex justify-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400">
              {success ? (
                <CheckCircle2 size={20} />
              ) : (
                <RotateCcw size={20} />
              )}
            </div>
          </div>

          {/* Heading */}
          <div className="mb-6 text-center">

            <h1 className="text-2xl font-extrabold tracking-tight">
              {success
                ? "Check your email"
                : "Reset your password"}
            </h1>

            <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
              {success
                ? "If an account exists with this email, you will receive a password reset link shortly."
                : "Enter your account email and we will send you a link to set a new password."}
            </p>

          </div>

          {/* Form */}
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
                onChange={(e) => setEmail(e.target.value)}
                disabled={success}
                className={`w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition focus:border-blue-900 focus:ring-2 focus:ring-blue-900/10 disabled:opacity-60 ${
                  darkMode
                    ? "border-slate-700 bg-slate-800 text-white placeholder:text-slate-500"
                    : "border-slate-200 bg-[#faf9ff] text-slate-800 placeholder:text-slate-400"
                }`}
              />

              {error && (
                <p className="mt-1 text-xs text-red-500">
                  {error}
                </p>
              )}
            </div>

            {/* Send Reset Link */}
            <motion.button
              type="submit"
              whileTap={{ scale: 0.98 }}
              disabled={loading || success}
              className="flex w-full items-center justify-center rounded-lg bg-[#06265f] py-3 text-xs font-bold text-white transition hover:bg-blue-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Sending reset link..."
                : success
                  ? "Reset link requested"
                  : "Send reset link"}
            </motion.button>

          </form>

          {/* Back to Login */}
          <div className="mt-5 border-t border-slate-200 pt-4 text-center dark:border-slate-700">

            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#06265f] transition hover:underline dark:text-blue-400"
            >
              <ArrowLeft size={14} />
              Back to log in
            </Link>

          </div>

        </motion.div>

      </main>

      {/* Footer */}
      <footer className="px-5 pb-5 text-center text-[10px] text-slate-500">
        Reset links expire after 30 minutes for your security.
      </footer>

    </div>
  );
}
