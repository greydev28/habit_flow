
import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
};

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
}: FeatureCardProps) {
  return (
    <motion.div
      whileHover={{ y: -7 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
    >
      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
        <Icon size={22} />
      </div>

      <h3 className="mb-2 font-extrabold text-slate-800 dark:text-white">
        {title}
      </h3>

      <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </motion.div>
  );
}
