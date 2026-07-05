import Link from "next/link";
import { CodeBlock } from "./CodeBlock";
import { Callout } from "./Callout";
import { Exercise } from "./Exercise";
import { categoryMeta } from "@/lib/categories";
import type { Lesson } from "@/lib/lessons";

type LessonContentProps = {
  lesson: Lesson;
};

export function LessonContent({ lesson }: LessonContentProps) {
  return (
    <article>
      <header className="mb-8 border-b border-zinc-800 pb-6">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
          <span>
            Lesson {lesson.order} · {lesson.duration}
          </span>
          {lesson.category !== "beginner" && (
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryMeta[lesson.category].badgeClass}`}
            >
              {categoryMeta[lesson.category].label}
            </span>
          )}
        </div>
        <h1 className="mb-3 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          {lesson.title}
        </h1>
        <p className="text-lg text-zinc-400">{lesson.description}</p>
      </header>

      <div className="space-y-10">
        {lesson.sections.map((section, index) => (
          <section key={index}>
            <h2 className="mb-3 text-xl font-semibold text-zinc-100">
              {section.title}
            </h2>
            <div className="space-y-3 text-zinc-300 leading-relaxed whitespace-pre-line">
              {section.content}
            </div>
            {section.code && <CodeBlock code={section.code} />}
            {section.tip && <Callout type="tip">{section.tip}</Callout>}
            {section.warning && (
              <Callout type="warning">{section.warning}</Callout>
            )}
          </section>
        ))}
      </div>

      {lesson.exercise && (
        <Exercise
          prompt={lesson.exercise.prompt}
          hint={lesson.exercise.hint}
          solution={lesson.exercise.solution}
        />
      )}
    </article>
  );
}

type LessonNavProps = {
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
};

export function LessonNav({ prev, next }: LessonNavProps) {
  return (
    <nav className="mt-12 flex items-stretch gap-4 border-t border-zinc-800 pt-8">
      {prev ? (
        <Link
          href={`/lessons/${prev.slug}`}
          className="group flex flex-1 flex-col rounded-xl border border-zinc-800 p-4 transition-colors hover:border-zinc-700 hover:bg-zinc-900/50"
        >
          <span className="mb-1 text-xs text-zinc-500">Previous</span>
          <span className="text-sm font-medium text-zinc-300 group-hover:text-zinc-100">
            ← {prev.title}
          </span>
        </Link>
      ) : (
        <div className="flex-1" />
      )}

      {next ? (
        <Link
          href={`/lessons/${next.slug}`}
          className="group flex flex-1 flex-col items-end rounded-xl border border-zinc-800 p-4 text-right transition-colors hover:border-zinc-700 hover:bg-zinc-900/50"
        >
          <span className="mb-1 text-xs text-zinc-500">Next</span>
          <span className="text-sm font-medium text-zinc-300 group-hover:text-zinc-100">
            {next.title} →
          </span>
        </Link>
      ) : (
        <div className="flex-1" />
      )}
    </nav>
  );
}
