import Link from "next/link";
import type { Metadata } from "next";
import { caseStudies, caseStudyCategoryMeta } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real-world C projects — SQLite, Linux, Redis, FreeRTOS, and nginx — and what they teach us.",
};

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="mb-10">
        <h1 className="mb-3 text-3xl font-bold text-zinc-50 sm:text-4xl">
          Case Studies
        </h1>
        <p className="text-lg text-zinc-400">
          See how the concepts from this course show up in real software that
          runs the world — databases, kernels, embedded systems, and web
          infrastructure.
        </p>
      </header>

      <div className="space-y-4">
        {caseStudies.map((study) => {
          const meta = caseStudyCategoryMeta[study.category];
          return (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className={`group block rounded-xl border p-6 transition-colors ${meta.cardClass}`}
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${meta.badgeClass}`}
                >
                  {meta.label}
                </span>
                <span className="text-xs text-zinc-500">{study.year}</span>
              </div>
              <h2 className="mb-1 text-xl font-semibold text-zinc-100 group-hover:text-zinc-50">
                {study.title}
              </h2>
              <p className="mb-3 text-sm text-zinc-400">{study.subtitle}</p>
              <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-zinc-500">
                {study.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-zinc-900/60 px-2 py-0.5 text-xs text-zinc-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
