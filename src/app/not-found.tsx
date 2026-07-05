import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <p className="mb-2 font-mono text-6xl font-bold text-zinc-700">404</p>
      <h1 className="mb-3 text-2xl font-bold text-zinc-100">Page not found</h1>
      <p className="mb-8 text-zinc-400">
        This lesson doesn&apos;t exist. Check the course outline for available
        lessons.
      </p>
      <Link
        href="/lessons"
        className="rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-medium text-zinc-950 hover:bg-sky-400"
      >
        Browse Lessons
      </Link>
    </div>
  );
}
