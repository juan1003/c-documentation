import Link from "next/link";
import { lessons } from "@/lib/lessons";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <p className="text-sm text-zinc-500">
          Learn C Programming — a free interactive course for beginners.
        </p>
        <div className="flex gap-4 text-sm text-zinc-500">
          <Link href="/lessons" className="hover:text-zinc-300">
            All Lessons
          </Link>
          <Link href="/case-studies" className="hover:text-zinc-300">
            Case Studies
          </Link>
          <Link
            href={`/lessons/${lessons[0].slug}`}
            className="hover:text-zinc-300"
          >
            Get Started
          </Link>
        </div>
      </div>
    </footer>
  );
}
