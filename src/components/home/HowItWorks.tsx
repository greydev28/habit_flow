
import { motion } from "motion/react";
import { fadeUp, staggerContainer } from "./animation";

const steps = [
  {
    number: "STEP 01",
    title: "Create your habits",
    description:
      "Add the daily habits you want to build, group them by category, and set a realistic daily target.",
  },
  {
    number: "STEP 02",
    title: "Stay consistent every day",
    description:
      "Check off habits as you complete them, and watch your daily streak grow without pressure.",
  },
  {
    number: "STEP 03",
    title: "Track your progress and celebrate growth",
    description:
      "Review weekly charts, monthly statistics, and celebrate small wins as your consistency compounds.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 dark:bg-slate-900">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            How HabitFlow works
          </h2>

          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Three simple steps to turn daily intentions into lasting routines.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-5 md:grid-cols-3"
        >
          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-7 dark:border-slate-800 dark:bg-slate-950"
            >
              <span className="text-xs font-extrabold tracking-widest text-blue-600">
                {step.number}
              </span>

              <h3 className="mb-3 mt-4 text-lg font-extrabold text-slate-800 dark:text-white">
                {step.title}
              </h3>

              <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
