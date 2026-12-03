import { create } from "zustand";
import { getHabitIcon } from "../utils/getHabitIcon";

export type HabitCategory = "Morning" | "Afternoon" | "Evening";

export interface Habit {
  id: number;
  name: string;
  description: string;
  category: HabitCategory;
  completed: boolean;
  streak: number;
  icon: string;
}

interface HabitState {
  habits: Habit[];

  toggleHabit: (id: number) => void;
  addHabit: (habit: Omit<Habit, "id" | "icon">) => void;
  deleteHabit: (id: number) => void;
}

const initialHabits: Habit[] = [];

export const useHabitStore = create<HabitState>((set) => ({
  habits: initialHabits,

  toggleHabit: (id) =>
    set((state) => ({
      habits: state.habits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      ),
    })),

  addHabit: (habit) =>
    set((state) => ({
      habits: [
        ...state.habits,
        {
          ...habit,
          id: Date.now(),
          icon: getHabitIcon(habit.name),
        },
      ],
    })),

  deleteHabit: (id) =>
    set((state) => ({
      habits: state.habits.filter(
        (habit) => habit.id !== id
      ),
    })),
}));