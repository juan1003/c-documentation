import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CaseStudyContent,
  CaseStudyNav,
} from "@/components/CaseStudyContent";
import {
  caseStudies,
  getCaseStudy,
  getAdjacentCaseStudies,
} from "@/lib/case-studies";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Case Study Not Found" };

  return {
    title: `${study.title} Case Study`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  const { prev, next } = getAdjacentCaseStudies(slug);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
      <Link
        href="/case-studies"
        className="mb-6 inline-flex items-center text-sm text-zinc-500 transition-colors hover:text-zinc-300"
      >
        ← All Case Studies
      </Link>
      <CaseStudyContent study={study} />
      <CaseStudyNav
        prev={prev ? { slug: prev.slug, title: prev.title } : null}
        next={next ? { slug: next.slug, title: next.title } : null}
      />
    </div>
  );
}
