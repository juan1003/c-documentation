import Link from "next/link";
import { CodeBlock } from "./CodeBlock";
import { Callout } from "./Callout";
import { caseStudyCategoryMeta } from "@/lib/case-studies";
import type { CaseStudy } from "@/lib/case-studies";

type CaseStudyContentProps = {
  study: CaseStudy;
};

export function CaseStudyContent({ study }: CaseStudyContentProps) {
  const meta = caseStudyCategoryMeta[study.category];

  return (
    <article>
      <header className="mb-8 border-b border-zinc-800 pb-6">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
          <span>{study.year}</span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${meta.badgeClass}`}
          >
            {meta.label}
          </span>
        </div>
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
          {study.title}
        </h1>
        <p className="mb-4 text-lg text-zinc-400">{study.subtitle}</p>
        <p className="leading-relaxed text-zinc-300">{study.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-zinc-800/80 px-2.5 py-1 text-xs text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="space-y-10">
        {study.sections.map((section, index) => (
          <section key={index}>
            <h2 className="mb-3 text-xl font-semibold text-zinc-100">
              {section.title}
            </h2>
            <div className="space-y-3 whitespace-pre-line leading-relaxed text-zinc-300">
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

      <section className="mt-10 rounded-xl border border-zinc-800 bg-zinc-900/30 p-6">
        <h2 className="mb-4 text-lg font-semibold text-zinc-100">
          Key Takeaways
        </h2>
        <ul className="space-y-2">
          {study.takeaways.map((item, i) => (
            <li key={i} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
              <span className="mt-1 shrink-0 text-sky-400">→</span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {study.relatedLessons.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-semibold text-zinc-100">
            Related Lessons
          </h2>
          <div className="flex flex-wrap gap-2">
            {study.relatedLessons.map((lesson) => (
              <Link
                key={lesson.slug}
                href={`/lessons/${lesson.slug}`}
                className="rounded-lg border border-zinc-700 px-3 py-1.5 text-sm text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-800"
              >
                {lesson.title}
              </Link>
            ))}
          </div>
        </section>
      )}

      {study.links && study.links.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-semibold text-zinc-100">
            Further Reading
          </h2>
          <ul className="space-y-2">
            {study.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-sky-400 hover:text-sky-300"
                >
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}

type CaseStudyNavProps = {
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
};

export function CaseStudyNav({ prev, next }: CaseStudyNavProps) {
  return (
    <nav className="mt-12 flex items-stretch gap-4 border-t border-zinc-800 pt-8">
      {prev ? (
        <Link
          href={`/case-studies/${prev.slug}`}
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
          href={`/case-studies/${next.slug}`}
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
