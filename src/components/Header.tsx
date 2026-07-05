import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500 font-mono text-sm font-bold text-zinc-950">
            C
          </span>
          <span className="font-semibold text-zinc-100">
            Learn C Programming
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-3">
          <Link
            href="/lessons"
            className="rounded-md px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
          >
            Lessons
          </Link>
          <Link
            href="/case-studies"
            className="rounded-md px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
          >
            Case Studies
          </Link>
          <Link
            href="/lessons#embedded"
            className="hidden rounded-md px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100 md:block"
          >
            Embedded
          </Link>
          <Link
            href="/lessons#operating-systems"
            className="hidden rounded-md px-3 py-1.5 text-sm text-zinc-400 transition-colors hover:text-zinc-100 md:block"
          >
            OS
          </Link>
          <Link
            href="/lessons/introduction"
            className="rounded-lg bg-sky-500 px-3 py-1.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-sky-400"
          >
            Start Learning
          </Link>
        </nav>
      </div>
    </header>
  );
}
