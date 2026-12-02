
import { create } from "zustand";

export type Habit = {
  id: number;
  name: string;
  completed: boolean;
};

type HabitState = {
  habits: Habit[];
  toggleHabit: (id: number) => void;
};

export const useHabitStore = create<HabitState>((set) => ({
  habits: [
    { id: 1, name: "Morning hydration", completed: true },
    { id: 2, name: "Deep work sprint", completed: true },
    { id: 3, name: "Morning meditation", completed: true },
    { id: 4, name: "Digital sunset", completed: false },
  ],

  toggleHabit: (id) =>
    set((state) => ({
      habits: state.habits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      ),
    })),
}));
