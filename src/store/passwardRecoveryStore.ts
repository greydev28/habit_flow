
import { create } from "zustand";

interface ResetPasswordState {
  email: string;
  loading: boolean;
  success: boolean;
  error: string;

  setEmail: (email: string) => void;
  validateEmail: () => boolean;
  sendResetLink: () => Promise<void>;
  resetForm: () => void;
}

export const useResetPasswordStore =
  create<ResetPasswordState>((set, get) => ({
    email: "",
    loading: false,
    success: false,
    error: "",

    setEmail: (email) =>
      set({
        email,
        error: "",
        success: false,
      }),

    validateEmail: () => {
      const { email } = get();

      if (!email.trim()) {
        set({ error: "Email address is required" });
        return false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        set({ error: "Enter a valid email address" });
        return false;
      }

      set({ error: "" });

      return true;
    },

    sendResetLink: async () => {
      if (!get().validateEmail()) return;

      set({ loading: true, success: false });

      try {
        const { email } = get();

        // Connect your password reset API here.
        console.log("Reset password requested for:", email);

        set({ success: true });

      } catch (error) {
        console.error("Password reset failed:", error);

        set({
          error: "Something went wrong. Please try again.",
        });
      } finally {
        set({ loading: false });
      }
    },

    resetForm: () =>
      set({
        email: "",
        loading: false,
        success: false,
        error: "",
      }),
  }));
