import Link from "next/link";
import {
  beginnerLessons,
  advancedLessons,
  embeddedLessons,
  operatingSystemsLessons,
  lessons,
} from "@/lib/lessons";
import { caseStudies, caseStudyCategoryMeta } from "@/lib/case-studies";
import { categoryMeta, courseSections } from "@/lib/categories";
import type { LessonCategory } from "@/lib/lessons";

const sectionLessons: Record<LessonCategory, typeof beginnerLessons> = {
  beginner: beginnerLessons,
  advanced: advancedLessons,
  embedded: embeddedLessons,
  "operating-systems": operatingSystemsLessons,
};

const features = [
  {
    icon: "📖",
    title: "21 Structured Lessons",
    description:
      "Four tracks: fundamentals, project structure, embedded systems, and operating systems.",
  },
  {
    icon: "💻",
    title: "Runnable Code Examples",
    description:
      "Copy every example directly into your terminal and see it work.",
  },
  {
    icon: "✏️",
    title: "Hands-on Exercises",
    description:
      "Practice with guided exercises, hints, and solutions after each lesson.",
  },
  {
    icon: "🔬",
    title: "Real-World Case Studies",
    description:
      "Explore how C powers SQLite, Linux, Redis, FreeRTOS, and nginx.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900/20 via-zinc-950 to-zinc-950" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="max-w-3xl">
            <p className="mb-4 inline-flex items-center rounded-full border border-sky-800/50 bg-sky-950/50 px-3 py-1 text-sm text-sky-300">
              Free · Self-paced · No signup required
            </p>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
              Master C Programming{" "}
              <span className="text-sky-400">from Zero</span>
            </h1>
            <p className="mb-8 text-lg leading-relaxed text-zinc-400 sm:text-xl">
              C is the language behind operating systems, databases, and
              embedded devices. Learn the fundamentals that power modern
              computing — one lesson at a time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/lessons/introduction"
                className="rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-sky-400"
              >
                Start Lesson 1 →
              </Link>
              <Link
                href="/lessons"
                className="rounded-lg border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-900"
              >
                Browse All Lessons
              </Link>
            </div>
          </div>

          {/* Code preview */}
          <div className="mt-12 max-w-xl rounded-xl border border-zinc-800 bg-zinc-950 p-1 shadow-2xl shadow-sky-900/10">
            <div className="flex items-center gap-1.5 border-b border-zinc-800 px-4 py-2.5">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <span className="ml-2 font-mono text-xs text-zinc-500">
                hello.c
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed">
              <code>
                <span className="text-purple-400">#include</span>{" "}
                <span className="text-emerald-400">&lt;stdio.h&gt;</span>
                {"\n\n"}
                <span className="text-sky-400">int</span>{" "}
                <span className="text-zinc-100">main</span>
                <span className="text-zinc-400">(</span>
                <span className="text-sky-400">void</span>
                <span className="text-zinc-400">) {"{"}</span>
                {"\n    "}
                <span className="text-zinc-100">printf</span>
                <span className="text-zinc-400">(</span>
                <span className="text-emerald-400">&quot;Hello, World!\\n&quot;</span>
                <span className="text-zinc-400">);</span>
                {"\n    "}
                <span className="text-sky-400">return</span>{" "}
                <span className="text-amber-400">0</span>
                <span className="text-zinc-400">;</span>
                {"\n"}
                <span className="text-zinc-400">{"}"}</span>
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="mb-10 text-center text-2xl font-bold text-zinc-100">
          Everything you need to get started
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-6"
            >
              <span className="mb-3 block text-2xl">{feature.icon}</span>
              <h3 className="mb-2 font-semibold text-zinc-100">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Course preview */}
      <section className="border-t border-zinc-800 bg-zinc-900/20">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-zinc-100">
                Course Outline
              </h2>
              <p className="mt-2 text-zinc-400">
                {lessons.length} lessons · four specialized tracks
              </p>
            </div>
            <Link
              href="/lessons"
              className="hidden text-sm text-sky-400 hover:text-sky-300 sm:block"
            >
              View all →
            </Link>
          </div>

          {courseSections.map((category, index) => {
            const meta = categoryMeta[category];
            const items = sectionLessons[category];
            return (
              <div key={category} className={index > 0 ? "mt-10" : ""}>
                <div className="mb-3 flex items-center justify-between">
                  <h3
                    className={`text-sm font-semibold uppercase tracking-wider ${meta.sectionHeadingClass}`}
                  >
                    {meta.sectionTitle}
                  </h3>
                  {category !== "beginner" && (
                    <Link
                      href={`/lessons#${meta.anchor}`}
                      className={`text-sm hover:opacity-80 ${meta.sectionHeadingClass}`}
                    >
                      View section →
                    </Link>
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((lesson) => (
                    <Link
                      key={lesson.slug}
                      href={`/lessons/${lesson.slug}`}
                      className={`group flex items-start gap-4 rounded-xl border p-4 transition-colors ${meta.cardClass}`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-sm transition-colors ${meta.iconClass}`}
                      >
                        {lesson.order}
                      </span>
                      <div>
                        <h3 className="font-medium text-zinc-200 group-hover:text-zinc-50">
                          {lesson.title}
                        </h3>
                        <p className="mt-1 text-sm text-zinc-500">
                          {lesson.description}
                        </p>
                        <p className="mt-2 text-xs text-zinc-600">
                          {lesson.duration}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Case studies preview */}
      <section className="border-t border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-zinc-100">Case Studies</h2>
              <p className="mt-2 text-zinc-400">
                See course concepts in production software
              </p>
            </div>
            <Link
              href="/case-studies"
              className="hidden text-sm text-sky-400 hover:text-sky-300 sm:block"
            >
              View all →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((study) => {
              const meta = caseStudyCategoryMeta[study.category];
              return (
                <Link
                  key={study.slug}
                  href={`/case-studies/${study.slug}`}
                  className={`group rounded-xl border p-5 transition-colors ${meta.cardClass}`}
                >
                  <span
                    className={`mb-3 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${meta.badgeClass}`}
                  >
                    {meta.label}
                  </span>
                  <h3 className="font-semibold text-zinc-100 group-hover:text-zinc-50">
                    {study.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500">{study.subtitle}</p>
                </Link>
              );
            })}
          </div>
          <div className="mt-6 text-center sm:hidden">
            <Link
              href="/case-studies"
              className="text-sm text-sky-400 hover:text-sky-300"
            >
              View all case studies →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
