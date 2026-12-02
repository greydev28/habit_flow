import { useState } from "react";
import { Moon, Sun, Save, UserRound, Bell } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import { useTheme } from "../store/ThemeContext";
export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [name, setName] = useState("Maya Lin");
  const [email, setEmail] = useState("maya.lin@habitflow.app");
  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Manage your profile, preferences and experience."
      />
      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <section className="card p-6">
          <div className="mb-5 flex items-center gap-3">
            <UserRound />
            <div>
              <h2 className="font-extrabold">Account preferences</h2>
              <p className="muted text-xs">Your personal information</p>
            </div>
          </div>
          <label className="mb-2 block text-sm font-bold">Full name</label>
          <input
            className="field mb-4"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label className="mb-2 block text-sm font-bold">Email address</label>
          <input
            className="field mb-5"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn-primary">
            <Save size={16} /> Save profile
          </button>
        </section>
        <div className="space-y-5">
          <section className="card p-6">
            <div className="mb-5 flex items-center gap-3">
              <Sun />
              <div>
                <h2 className="font-extrabold">Appearance</h2>
                <p className="muted text-xs">
                  Choose your preferred workspace theme
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setTheme("light")}
                className={`rounded-xl border p-4 text-left ${theme === "light" ? "border-[#153986] ring-2 ring-[#153986]/15" : ""}`}
                style={{ background: "#FAF9FF", color: "#131B2D" }}
              >
                <Sun />
                <p className="mt-3 font-extrabold">Light mode</p>
                <p className="text-xs">Crisp daylight workspace</p>
              </button>
              <button
                onClick={() => setTheme("dark")}
                className={`rounded-xl border p-4 text-left ${theme === "dark" ? "border-[#F29802] ring-2 ring-[#F29802]/20" : ""}`}
                style={{ background: "#0B1324", color: "#DAE2FB" }}
              >
                <Moon />
                <p className="mt-3 font-extrabold">Dark mode</p>
                <p className="text-xs">Deep navy evening focus</p>
              </button>
            </div>
          </section>
          <section className="card p-6">
            <div className="mb-4 flex items-center gap-3">
              <Bell />
              <div>
                <h2 className="font-extrabold">Notification preferences</h2>
                <p className="muted text-xs">
                  Choose what HabitFlow reminds you about
                </p>
              </div>
            </div>
            {[
              "Daily habit reminders",
              "Streak milestones",
              "Weekly progress summary",
            ].map((x) => (
              <label
                key={x}
                className="flex items-center justify-between border-b py-3 last:border-0"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="text-sm font-bold">{x}</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 accent-[#153986]"
                />
              </label>
            ))}
          </section>
        </div>
      </div>
    </>
  );
}
