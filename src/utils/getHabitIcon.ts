export const getHabitIcon = (habitName: string): string => {
  const name = habitName.toLowerCase();

  const iconRules = [
    { keywords: ["exercise", "gym", "workout", "fitness"], icon: "dumbbell" },
    { keywords: ["read", "book", "study", "learning"], icon: "book-open" },
    { keywords: ["water", "drink", "hydration"], icon: "droplets" },
    { keywords: ["meditation", "mindfulness"], icon: "brain" },
    { keywords: ["code", "coding", "programming"], icon: "code" },
    { keywords: ["walk", "walking", "running", "jogging"], icon: "footprints" },
    { keywords: ["sleep", "rest"], icon: "moon" },
    { keywords: ["food", "eat", "healthy"], icon: "apple" },
    { keywords: ["pray", "prayer"], icon: "hand-heart" },
    { keywords: ["write", "writing", "journal"], icon: "pen-line" },
    { keywords: ["music", "sing", "guitar"], icon: "music" },
    { keywords: ["clean", "cleaning", "organize"], icon: "sparkles" },
  ];

  const matched = iconRules.find((rule) =>
    rule.keywords.some((keyword) => name.includes(keyword))
  );

  return matched?.icon ?? "target";
};