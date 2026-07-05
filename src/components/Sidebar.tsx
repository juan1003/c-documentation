"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  beginnerLessons,
  advancedLessons,
  embeddedLessons,
  operatingSystemsLessons,
} from "@/lib/lessons";
import { categoryMeta } from "@/lib/categories";
import type { Lesson, LessonCategory } from "@/lib/lessons";

const sectionLessons: Record<LessonCategory, Lesson[]> = {
  beginner: beginnerLessons,
  advanced: advancedLessons,
  embedded: embeddedLessons,
  "operating-systems": operatingSystemsLessons,
};

function LessonLinks({ items }: { items: Lesson[] }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-0.5">
      {items.map((lesson) => {
        const href = `/lessons/${lesson.slug}`;
        const isActive = pathname === href;

        return (
          <Link
            key={lesson.slug}
            href={href}
            className={`flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
              isActive
                ? "bg-sky-500/10 text-sky-300"
                : "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
            }`}
          >
            <span
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs font-medium ${
                isActive
                  ? "bg-sky-500 text-zinc-950"
                  : "bg-zinc-800 text-zinc-500"
              }`}
            >
              {lesson.order}
            </span>
            <span className="leading-snug">{lesson.title}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const sections: LessonCategory[] = [
    "beginner",
    "advanced",
    "embedded",
    "operating-systems",
  ];

  return (
    <aside className="hidden w-64 shrink-0 lg:block">
      <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-4">
        {sections.map((category, index) => {
          const meta = categoryMeta[category];
          return (
            <div key={category} className={index > 0 ? "mt-8" : ""}>
              <p
                className={`mb-3 text-xs font-semibold uppercase tracking-wider ${meta.sectionHeadingClass}`}
              >
                {meta.sectionTitle}
              </p>
              <LessonLinks items={sectionLessons[category]} />
            </div>
          );
        })}
      </div>
    </aside>
  );
}
