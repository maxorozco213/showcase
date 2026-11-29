export const accentColors = ["purple", "cyan", "pink", "green", "orange", "blue"] as const;

export type AccentColor = (typeof accentColors)[number];

const accentGradients: Record<AccentColor, string> = {
  purple: "from-violet-500 to-purple-600",
  cyan: "from-cyan-400 to-blue-500",
  pink: "from-pink-500 to-rose-500",
  green: "from-emerald-400 to-teal-500",
  orange: "from-amber-400 to-orange-500",
  blue: "from-blue-400 to-indigo-600",
};

const accentDots: Record<AccentColor, string> = {
  purple: "bg-violet-400",
  cyan: "bg-cyan-400",
  pink: "bg-pink-400",
  green: "bg-emerald-400",
  orange: "bg-amber-400",
  blue: "bg-blue-400",
};

export function accentGradient(color: AccentColor) {
  return accentGradients[color];
}

export function accentDot(color: AccentColor) {
  return accentDots[color];
}
