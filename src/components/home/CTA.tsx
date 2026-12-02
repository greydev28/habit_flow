
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { fadeUp } from "./animation";

export default function CTA() {
  return (
    <section className="bg-white px-6 py-24 text-center dark:bg-slate-900">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto max-w-3xl"
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-4xl">
          Start Building the Life You Want.
        </h2>

        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          One habit at a time. One day at a time.
        </p>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="/onboarding"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-950 px-7 py-3 text-sm font-bold text-white hover:bg-blue-800"
        >
          Get Started Free
          <ArrowRight size={16} />
        </motion.a>
      </motion.div>
    </section>
  );
}
