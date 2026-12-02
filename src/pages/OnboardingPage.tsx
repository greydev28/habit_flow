import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Heart,
  Timer,
  Flower2,
  Moon,
  ArrowRight,
} from "lucide-react";
import logo from "../assets/logo.png";
const choices = [
  {
    title: "Health & energy",
    desc: "Hydration, morning mobility, and steady daily movement.",
    icon: Heart,
  },
  {
    title: "Deep focus",
    desc: "Protected work blocks, reading, and skill practice.",
    icon: Timer,
  },
  {
    title: "Mindfulness",
    desc: "Screen-free walks, breathing pauses, and reflection.",
    icon: Flower2,
  },
  {
    title: "Better sleep",
    desc: "Consistent wind-down routines and digital sunsets.",
    icon: Moon,
  },
];
export default function OnboardingPage() {
  const [selected, setSelected] = useState(["Health & energy", "Deep focus"]);
  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="mb-10 flex items-center gap-2 text-xl font-black"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#153986] text-white">
            <img src={logo} alt="HabitFlow Logo" className="h-12 w-12 object-contain" />
          </span>
          Habit<span className="text-[#F29802]">Flow</span>
        </Link>
        <p className="text-sm font-extrabold text-[#F29802]">
          PERSONALISE YOUR EXPERIENCE
        </p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">
          Turn daily routines into visible momentum.
        </h1>
        <p className="muted mt-3">
          Choose what matters to you. We'll help you get started with a simple
          routine.
        </p>
        <h2 className="mt-9 text-xl font-extrabold">Pick your focus areas</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {choices.map(({ title, desc, icon: Icon }) => {
            const active = selected.includes(title);
            return (
              <button
                key={title}
                onClick={() =>
                  setSelected(
                    active
                      ? selected.filter((x) => x !== title)
                      : [...selected, title],
                  )
                }
                className="card p-5 text-left"
                style={
                  active
                    ? {
                        borderColor: "#153986",
                        boxShadow: "0 0 0 2px rgba(21,57,134,.12)",
                      }
                    : {}
                }
              >
                <div className="flex justify-between">
                  <Icon className="text-[#153986] dark:text-[#B3C5FF]" />
                  {active && <CheckCircle2 className="text-[#006C44]" />}
                </div>
                <h3 className="mt-4 font-extrabold">{title}</h3>
                <p className="muted mt-1 text-sm">{desc}</p>
              </button>
            );
          })}
        </div>
        <h2 className="mt-9 text-xl font-extrabold">Set your daily rhythm</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {["Morning · 8:00 AM", "Midday · 12:30 PM", "Evening · 8:30 PM"].map(
            (x) => (
              <div key={x} className="card p-4 text-center text-sm font-bold">
                {x}
              </div>
            ),
          )}
        </div>
        <Link to="/dashboard" className="btn-primary mt-8 w-full py-3">
          Continue <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}
