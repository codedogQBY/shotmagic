export interface GradientPreset {
  id: string;
  name: string;
  colors: [string, string];
  angle: number;
}

export const gradients: GradientPreset[] = [
  { id: "purple-blue", name: "Purple Blue", colors: ["#667eea", "#764ba2"], angle: 135 },
  { id: "warm-flame", name: "Warm Flame", colors: ["#ff9a9e", "#fad0c4"], angle: 135 },
  { id: "ocean-blue", name: "Ocean Blue", colors: ["#2E3192", "#1BFFFF"], angle: 135 },
  { id: "lavender", name: "Lavender", colors: ["#ee9ca7", "#ffdde1"], angle: 135 },
  { id: "midnight", name: "Midnight", colors: ["#232526", "#414345"], angle: 135 },
  { id: "fresh-air", name: "Fresh Air", colors: ["#a8edea", "#fed6e3"], angle: 135 },
  { id: "sunset", name: "Sunset", colors: ["#fa709a", "#fee140"], angle: 135 },
  { id: "peach", name: "Peach", colors: ["#ffecd2", "#fcb69f"], angle: 135 },
  { id: "emerald", name: "Emerald", colors: ["#11998e", "#38ef7d"], angle: 135 },
  { id: "deep-space", name: "Deep Space", colors: ["#000428", "#004e92"], angle: 135 },
  { id: "berry", name: "Berry", colors: ["#8E2DE2", "#4A00E0"], angle: 135 },
  { id: "aqua", name: "Aqua", colors: ["#13547a", "#80d0c7"], angle: 135 },
  { id: "candy", name: "Candy", colors: ["#d585ff", "#00ffee"], angle: 135 },
  { id: "coral", name: "Coral", colors: ["#ff6e7f", "#bfe9ff"], angle: 135 },
  { id: "lime", name: "Lime", colors: ["#a8e063", "#56ab2f"], angle: 135 },
  { id: "royal", name: "Royal", colors: ["#141e30", "#243b55"], angle: 135 },
  { id: "aurora", name: "Aurora", colors: ["#7F7FD5", "#86A8E7"], angle: 135 },
  { id: "flamingo", name: "Flamingo", colors: ["#f093fb", "#f5576c"], angle: 135 },
  { id: "sky", name: "Sky", colors: ["#1CB5E0", "#000851"], angle: 135 },
  { id: "warm-orange", name: "Warm Orange", colors: ["#f46b45", "#eea849"], angle: 135 },
];

export function getGradient(id: string): GradientPreset {
  return gradients.find((g) => g.id === id) ?? gradients[0];
}

export function gradientToCSS(gradient: GradientPreset): string {
  return `linear-gradient(${gradient.angle}deg, ${gradient.colors[0]}, ${gradient.colors[1]})`;
}
