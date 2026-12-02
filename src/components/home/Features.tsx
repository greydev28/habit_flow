
import { BarChart3, CalendarDays, Flame, Target } from "lucide-react";
import { motion } from "motion/react";
import FeatureCard from "./FeatureCard";
import { fadeUp, staggerContainer } from "./animation";

const features = [
  {
    icon: Target,
    title: "Daily Habit Tracking",
    description:
      "Check off morning, midday, and evening habits in one easy-to-use dashboard. Stay on track with your daily progress.",
    color: "bg-violet-100 text-violet-600",
  },
  {
    icon: BarChart3,
    title: "Progress Analytics",
    description:
      "Understand your consistency and identify meaningful patterns, habit performance, daily and category insights.",
    color: "bg-amber-100 text-amber-600",
  },
  {
    icon: Flame,
    title: "Streak Monitoring",
    description:
      "Track daily and long-term streaks with gentle reminders and automatic streak monitoring.",
    color: "bg-rose-100 text-rose-600",
  },
  {
    icon: CalendarDays,
    title: "Personalized Routines",
    description:
      "Organize habits into morning, afternoon, and evening schedules and reminders.",
    color: "bg-emerald-100 text-emerald-600",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-slate-50 py-20 dark:bg-slate-950">

      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Everything you need to stay consistent
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 dark:text-slate-400">
            Thoughtful tools designed to keep your daily routine
            clear, motivating, and easy to maintain.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-5 sm:grid-cols-2"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={fadeUp}>
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
