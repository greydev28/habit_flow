import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Activity, ArrowLeft } from "lucide-react";
export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Start building better habits, one day at a time."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Connect this form to the FastAPI registration endpoint next.");
        }}
        className="space-y-4"
      >
        <label className="block text-sm font-bold">
          Full name
          <input className="field mt-2" placeholder="Maya Lin" required />
        </label>
        <label className="block text-sm font-bold">
          Email address
          <input
            className="field mt-2"
            type="email"
            placeholder="you@example.com"
            required
          />
        </label>
        <label className="block text-sm font-bold">
          Password
          <input
            className="field mt-2"
            type="password"
            placeholder="Create a password"
            minLength={8}
            required
          />
        </label>
        <button className="btn-primary w-full py-3">Create account</button>
      </form>
      <p className="muted mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-extrabold text-[#153986] dark:text-[#B3C5FF]"
        >
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-2 text-xl font-black"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#153986] text-white">
            <Activity />
          </span>
          Habit<span className="text-[#F29802]">Flow</span>
        </Link>
        <section className="card p-7 sm:p-9">
          <h1 className="text-2xl font-black">{title}</h1>
          <p className="muted mb-7 mt-2 text-sm">{subtitle}</p>
          {children}
        </section>
        <Link
          to="/"
          className="muted mt-6 flex items-center justify-center gap-2 text-sm font-bold"
        >
          <ArrowLeft size={15} /> Back to home
        </Link>
      </div>
    </main>
  );
}
