
import { create } from "zustand";

interface LoginState {
  email: string;
  password: string;
  showPassword: boolean;
  keepSignedIn: boolean;
  loading: boolean;
  errors: {
    email?: string;
    password?: string;
  };

  setField: (
    field: "email" | "password",
    value: string
  ) => void;

  togglePassword: () => void;
  setKeepSignedIn: (value: boolean) => void;
  validateForm: () => boolean;
  login: () => Promise<void>;
  resetForm: () => void;
}

export const useLoginStore = create<LoginState>((set, get) => ({
  email: "",
  password: "",
  showPassword: false,
  keepSignedIn: true,
  loading: false,
  errors: {},

  setField: (field, value) => {
    set((state) => ({
      [field]: value,
      errors: {
        ...state.errors,
        [field]: undefined,
      },
    }));
  },

  togglePassword: () =>
    set((state) => ({
      showPassword: !state.showPassword,
    })),

  setKeepSignedIn: (value) =>
    set({ keepSignedIn: value }),

  validateForm: () => {
    const { email, password } = get();

    const errors: LoginState["errors"] = {};

    if (!email.trim()) {
      errors.email = "Email address is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      errors.email = "Enter a valid email address";
    }

    if (!password) {
      errors.password = "Password is required";
    }

    set({ errors });

    return Object.keys(errors).length === 0;
  },

  login: async () => {
    if (!get().validateForm()) return;

    set({ loading: true });

    try {
      const { email, password, keepSignedIn } = get();

      // Connect your login API here.
      console.log({
        email,
        password,
        keepSignedIn,
      });

    } catch (error) {
      console.error("Login failed:", error);
    } finally {
      set({ loading: false });
    }
  },

  resetForm: () =>
    set({
      email: "",
      password: "",
      showPassword: false,
      keepSignedIn: true,
      errors: {},
    }),
}));
