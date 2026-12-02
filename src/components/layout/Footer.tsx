import logo from "../../assets/logo.png";
export default function Footer() {
  const links = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "About", href: "#about" },
    { label: "Sign In", href: "/login" },
  ];

  return (
    <footer className="border-t border-slate-100 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row">

        <a
          href="/"
          className="flex items-center gap-2 font-extrabold text-slate-800 dark:text-white"
        >
          <img src={logo} alt="HabitFlow Logo" className="h-10 w-10" />
          HabitFlow
        </a>

        <div className="flex flex-wrap justify-center gap-5">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="text-xs text-slate-400">
          © 2026 HabitFlow. All rights reserved.
        </p>

      </div>
    </footer>
  );
}
