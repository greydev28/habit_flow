
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import HowItWorks from "../components/home/HowItWorks";
import DashboardPreview from "../components/home/DashboardPreview";
import CTA from "../components/home/CTA";

import { useThemeStore } from "../store/themeStore";

export default function HomePage() {
  const darkMode = useThemeStore((state) => state.darkMode);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white text-slate-900 transition-colors duration-500 dark:bg-slate-950 dark:text-white">

        <Navbar />

        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <DashboardPreview />
          <CTA />
        </main>

        <Footer />

      </div>
    </div>
  );
}
