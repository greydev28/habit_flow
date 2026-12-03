
import { create } from "zustand";

interface AuthState {
  fullName: string;
  email: string;
  password: string;
  showPassword: boolean;
  loading: boolean;
  errors: Partial<Record<"fullName" | "email" | "password", string>>;

  setField: (
    field: "fullName" | "email" | "password",
    value: string
  ) => void;

  togglePassword: () => void;
  validateForm: () => boolean;
  signup: () => Promise<void>;
  resetForm: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  fullName: "",
  email: "",
  password: "",
  showPassword: false,
  loading: false,
  errors: {},

  setField: (field, value) =>
    set({ [field]: value }),

  togglePassword: () =>
    set((state) => ({
      showPassword: !state.showPassword,
    })),

  validateForm: () => {
    const { fullName, email, password } = get();

    const errors: AuthState["errors"] = {};

    if (!fullName.trim()) {
      errors.fullName = "Full name is required";
    }

    if (!email.trim()) {
      errors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      errors.email = "Enter a valid email address";
    }

    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    } else if (
      !/[a-zA-Z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      errors.password = "Use a mix of letters and numbers";
    }

    set({ errors });

    return Object.keys(errors).length === 0;
  },

  signup: async () => {
    if (!get().validateForm()) return;

    set({ loading: true });

    try {
      const { fullName, email, password } = get();

      // Connect your registration API here.
      console.log({ fullName, email, password });

    } catch (error) {
      console.error("Signup failed:", error);
    } finally {
      set({ loading: false });
    }
  },

  resetForm: () =>
    set({
      fullName: "",
      email: "",
      password: "",
      errors: {},
      showPassword: false,
    }),
}));
