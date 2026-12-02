
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useThemeStore } from "../../store/themeStore";
import logo from "../../assets/logo.png";

export default function Navbar() {
  const { darkMode, toggleTheme } = useThemeStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "About", href: "#about" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <a href="/" className="flex items-center gap-2">
          <img src={logo} alt="HabitFlow Logo" className="h-10 w-10" />
          <span className="text-xl font-extrabold text-slate-900 dark:text-white">
            HabitFlow
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">

          <motion.button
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
                {darkMode ? <Sun size={19} /> : <Moon size={19} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <a
            href="/login"
            className="text-sm font-bold text-slate-600 dark:text-slate-300"
          >
            Sign In
          </a>

          <a
            href="/onboarding"
            className="rounded-full bg-blue-950 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-800"
          >
            Get Started Free
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-slate-700 dark:text-white md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 md:hidden"
          >
            <div className="flex flex-col gap-5 px-6 py-5">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  {link.label}
                </a>
              ))}

              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 text-left text-sm dark:text-white"
              >
                {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                {darkMode ? "Light Mode" : "Dark Mode"}
              </button>

              <a href="/login" className="text-sm dark:text-white">
                Sign In
              </a>

              <a
                href="/onboarding"
                className="rounded-full bg-blue-950 px-5 py-3 text-center text-sm font-bold text-white"
              >
                Get Started Free
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
