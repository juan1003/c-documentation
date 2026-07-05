import Link from "next/link";
import type { Metadata } from "next";
import {
  beginnerLessons,
  advancedLessons,
  embeddedLessons,
  operatingSystemsLessons,
  lessons,
} from "@/lib/lessons";
import { categoryMeta, courseSections } from "@/lib/categories";
import type { Lesson, LessonCategory } from "@/lib/lessons";

const sectionLessons: Record<LessonCategory, Lesson[]> = {
  beginner: beginnerLessons,
  advanced: advancedLessons,
  embedded: embeddedLessons,
  "operating-systems": operatingSystemsLessons,
};

export const metadata: Metadata = {
  title: "All Lessons",
  description:
    "Browse beginner, advanced, embedded systems, and operating systems C programming lessons.",
};

function LessonList({ items }: { items: Lesson[] }) {
  return (
    <div className="space-y-3">
      {items.map((lesson) => {
        const meta = categoryMeta[lesson.category];
        return (
          <Link
            key={lesson.slug}
            href={`/lessons/${lesson.slug}`}
            className={`group flex items-center gap-4 rounded-xl border p-5 transition-colors ${meta.cardClass}`}
          >
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-medium transition-colors ${meta.listIconClass}`}
            >
              {String(lesson.order).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-semibold text-zinc-100 group-hover:text-zinc-50">
                {lesson.title}
              </h2>
              <p className="mt-0.5 truncate text-sm text-zinc-500">
                {lesson.description}
              </p>
            </div>
            <span className="hidden shrink-0 text-sm text-zinc-600 sm:block">
              {lesson.duration}
            </span>
            <span className="shrink-0 text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-400">
              →
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export default function LessonsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="mb-10">
        <h1 className="mb-3 text-3xl font-bold text-zinc-50 sm:text-4xl">
          All Lessons
        </h1>
        <p className="text-lg text-zinc-400">
          {lessons.length} lessons across four tracks — start with beginner
          fundamentals, then explore specialized topics.
        </p>
      </header>

      {courseSections.map((category, index) => {
        const meta = categoryMeta[category];
        return (
          <section
            key={category}
            id={meta.anchor}
            className={index < courseSections.length - 1 ? "mb-12" : ""}
          >
            <h2
              className={`mb-1 text-sm font-semibold uppercase tracking-wider ${meta.sectionHeadingClass}`}
            >
              {meta.sectionTitle}
            </h2>
            <p className="mb-4 text-sm text-zinc-500">{meta.description}</p>
            <LessonList items={sectionLessons[category]} />
          </section>
        );
      })}
    </div>
  );
}
