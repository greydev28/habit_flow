import { AuthShell } from "./SignUpPage";
export default function PasswordRecoveryPage() {
  return (
    <AuthShell
      title="Reset your password"
      subtitle="Enter the email address associated with your account."
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert(
            "Connect this form to the FastAPI password recovery flow next.",
          );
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
        <button className="btn-primary w-full py-3">Send reset link</button>
      </form>
    </AuthShell>
  );
}
