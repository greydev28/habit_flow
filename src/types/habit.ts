export type HabitCategory = "Health" | "Focus" | "Mindfulness" | "Sleep";
export type Habit = {
  id: string;
  title: string;
  description: string;
  category: HabitCategory;
  time: string;
  completed: boolean;
  streak: number;
  color: string;
};
