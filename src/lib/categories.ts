import type { LessonCategory } from "./lessons";

export type CategoryMeta = {
  label: string;
  sectionTitle: string;
  description: string;
  anchor: string;
  badgeClass: string;
  sectionHeadingClass: string;
  cardClass: string;
  iconClass: string;
  listIconClass: string;
};

export const categoryMeta: Record<LessonCategory, CategoryMeta> = {
  beginner: {
    label: "Beginner",
    sectionTitle: "Beginner · Fundamentals",
    description: "Core C syntax and concepts for first-time programmers.",
    anchor: "beginner",
    badgeClass: "bg-sky-500/15 text-sky-300",
    sectionHeadingClass: "text-zinc-500",
    cardClass:
      "border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/50",
    iconClass:
      "bg-zinc-800 text-zinc-400 group-hover:bg-sky-500/20 group-hover:text-sky-400",
    listIconClass:
      "bg-zinc-800 text-zinc-400 group-hover:bg-sky-500/20 group-hover:text-sky-400",
  },
  advanced: {
    label: "Advanced",
    sectionTitle: "Advanced · Project Structure",
    description:
      "Learn how real C projects organize files, headers, and build systems.",
    anchor: "advanced",
    badgeClass: "bg-violet-500/15 text-violet-300",
    sectionHeadingClass: "text-violet-400/80",
    cardClass:
      "border-violet-900/30 bg-violet-950/10 hover:border-violet-800/50 hover:bg-violet-950/20",
    iconClass:
      "bg-violet-950/50 text-violet-400 group-hover:bg-violet-500/20",
    listIconClass:
      "bg-violet-950/50 text-violet-400 group-hover:bg-violet-500/20",
  },
  embedded: {
    label: "Embedded",
    sectionTitle: "Embedded Systems",
    description:
      "Program microcontrollers, interact with hardware, and meet real-time constraints.",
    anchor: "embedded",
    badgeClass: "bg-amber-500/15 text-amber-300",
    sectionHeadingClass: "text-amber-400/80",
    cardClass:
      "border-amber-900/30 bg-amber-950/10 hover:border-amber-800/50 hover:bg-amber-950/20",
    iconClass:
      "bg-amber-950/50 text-amber-400 group-hover:bg-amber-500/20",
    listIconClass:
      "bg-amber-950/50 text-amber-400 group-hover:bg-amber-500/20",
  },
  "operating-systems": {
    label: "Operating Systems",
    sectionTitle: "Operating Systems",
    description:
      "Processes, system calls, memory, and concurrency at the OS level.",
    anchor: "operating-systems",
    badgeClass: "bg-emerald-500/15 text-emerald-300",
    sectionHeadingClass: "text-emerald-400/80",
    cardClass:
      "border-emerald-900/30 bg-emerald-950/10 hover:border-emerald-800/50 hover:bg-emerald-950/20",
    iconClass:
      "bg-emerald-950/50 text-emerald-400 group-hover:bg-emerald-500/20",
    listIconClass:
      "bg-emerald-950/50 text-emerald-400 group-hover:bg-emerald-500/20",
  },
};

export const courseSections: LessonCategory[] = [
  "beginner",
  "advanced",
  "embedded",
  "operating-systems",
];
