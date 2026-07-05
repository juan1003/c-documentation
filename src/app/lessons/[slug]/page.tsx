import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Sidebar } from "@/components/Sidebar";
import { LessonContent, LessonNav } from "@/components/LessonContent";
import {
  lessons,
  getLesson,
  getAdjacentLessons,
} from "@/lib/lessons";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return { title: "Lesson Not Found" };

  return {
    title: lesson.title,
    description: lesson.description,
  };
}

export default async function LessonPage({ params }: PageProps) {
  const { slug } = await params;
  const lesson = getLesson(slug);

  if (!lesson) {
    notFound();
  }

  const { prev, next } = getAdjacentLessons(slug);

  return (
    <div className="mx-auto flex max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:py-12">
      <Sidebar />
      <div className="min-w-0 flex-1 max-w-3xl">
        <LessonContent lesson={lesson} />
        <LessonNav
          prev={prev ? { slug: prev.slug, title: prev.title } : null}
          next={next ? { slug: next.slug, title: next.title } : null}
        />
      </div>
    </div>
  );
}
