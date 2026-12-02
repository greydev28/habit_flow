
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import HabitOverview from "./HabitOverView";
import { fadeUp, staggerContainer } from "./animation";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-20 transition-colors duration-500 dark:from-slate-950 dark:to-slate-900 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2">

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-blue-800 dark:bg-blue-950 dark:text-blue-300"
          >
            <Sparkles size={14} />
            Your journey to better habits starts here
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white md:text-5xl lg:text-6xl"
          >
            Build Better Habits.
            <br />
            Become Your Best Self.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg text-base leading-7 text-slate-500 dark:text-slate-400"
          >
            Small daily actions create extraordinary results.
            Track your habits, stay consistent, and make progress
            every day with HabitFlow.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <a
              href="/onboarding"
              className="inline-flex items-center gap-2 rounded-full bg-blue-950 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-800"
            >
              Get Started Free
              <ArrowRight size={16} />
            </a>

            <a
              href="#features"
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              Explore Features
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <HabitOverview />
        </motion.div>

      </div>
    </section>
  );
}
