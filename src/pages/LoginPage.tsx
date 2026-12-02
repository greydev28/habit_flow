import { Link } from "react-router-dom";
import { AuthShell } from "./SignUpPage";
export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to pick up where you left off."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Connect this form to the FastAPI login endpoint next.");
        }}
        className="space-y-4"
      >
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
            placeholder="Enter your password"
            required
          />
        </label>
        <div className="text-right">
          <Link
            to="/password-recovery"
            className="text-sm font-extrabold text-[#153986] dark:text-[#B3C5FF]"
          >
            Forgot password?
          </Link>
        </div>
        <button className="btn-primary w-full py-3">Log in</button>
      </form>
      <p className="muted mt-6 text-center text-sm">
        New to HabitFlow?{" "}
        <Link
          to="/signup"
          className="font-extrabold text-[#153986] dark:text-[#B3C5FF]"
        >
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
