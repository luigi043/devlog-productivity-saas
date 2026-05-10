export type DevProject = {
  id: string;
  name: string;
  color: string;
  totalMinutes: number;
};

export type CodingSession = {
  id: string;
  projectId: string;
  date: string;
  language: string;
  minutes: number;
  note: string;
};

export const user = {
  name: "Luigi",
  weeklyGoalMinutes: 900,
  currentStreak: 14,
  longestStreak: 31,
};

export const projects: DevProject[] = [
  { id: "p-1", name: "Auth Rewrite", color: "#2563eb", totalMinutes: 420 },
  { id: "p-2", name: "Design System", color: "#10a37f", totalMinutes: 310 },
  { id: "p-3", name: "API Gateway", color: "#d97706", totalMinutes: 260 },
  { id: "p-4", name: "Bug Bash Tool", color: "#7c3aed", totalMinutes: 180 },
];

export const sessions: CodingSession[] = [
  {
    id: "s-1",
    projectId: "p-1",
    date: "2026-05-10",
    language: "TypeScript",
    minutes: 135,
    note: "Built JWT refresh flow and session guard.",
  },
  {
    id: "s-2",
    projectId: "p-2",
    date: "2026-05-10",
    language: "CSS",
    minutes: 95,
    note: "Tokenized spacing and button radius system.",
  },
  {
    id: "s-3",
    projectId: "p-3",
    date: "2026-05-09",
    language: "Go",
    minutes: 160,
    note: "Benchmarked route matching and proxy middleware.",
  },
  {
    id: "s-4",
    projectId: "p-1",
    date: "2026-05-08",
    language: "TypeScript",
    minutes: 120,
    note: "Added Zod validation for auth routes.",
  },
  {
    id: "s-5",
    projectId: "p-4",
    date: "2026-05-07",
    language: "React",
    minutes: 180,
    note: "Built local bug feed and leaderboard demo.",
  },
];

export const heatmapDays = Array.from({ length: 35 }, (_, index) => {
  const minutes = [0, 25, 45, 90, 120, 180, 220][(index * 3) % 7];

  return {
    day: index + 1,
    minutes,
  };
});

export const weeklySummary = {
  title: "Strong platform week",
  text:
    "You spent the most time on Auth Rewrite, with a healthy split between API work and UI systems. The week shows strong consistency: five active days, two long deep-work blocks, and a 14-day streak still alive.",
  highlights: ["Auth validation shipped", "Design tokens stabilized", "Bug Bash demo reached build-ready state"],
};

export function projectName(projectId: string) {
  return projects.find((project) => project.id === projectId)?.name ?? "Unknown project";
}

export function totalMinutes() {
  return sessions.reduce((sum, session) => sum + session.minutes, 0);
}

export function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) {
    return `${mins}m`;
  }

  return `${hours}h ${mins}m`;
}

export function weeklyGoalPercent() {
  return Math.min(100, Math.round((totalMinutes() / user.weeklyGoalMinutes) * 100));
}

