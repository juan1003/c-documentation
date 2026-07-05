"use client";

import { useState } from "react";
import { CodeBlock } from "./CodeBlock";

type ExerciseProps = {
  prompt: string;
  hint: string;
  solution: string;
};

export function Exercise({ prompt, hint, solution }: ExerciseProps) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div className="mt-10 rounded-xl border border-sky-800/40 bg-sky-950/20 p-6">
      <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-sky-300">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500/20 text-sm">
          ✏️
        </span>
        Try It Yourself
      </h3>
      <p className="mb-4 text-zinc-300">{prompt}</p>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setShowHint(!showHint)}
          className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition-colors hover:border-zinc-500 hover:bg-zinc-800"
        >
          {showHint ? "Hide Hint" : "Show Hint"}
        </button>
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="rounded-lg border border-sky-700/50 bg-sky-900/30 px-4 py-2 text-sm text-sky-300 transition-colors hover:bg-sky-900/50"
        >
          {showSolution ? "Hide Solution" : "Show Solution"}
        </button>
      </div>

      {showHint && (
        <div className="mt-4 rounded-lg border border-zinc-700 bg-zinc-900/50 px-4 py-3">
          <p className="text-sm text-zinc-400">
            <span className="font-medium text-zinc-300">Hint: </span>
            {hint}
          </p>
        </div>
      )}

      {showSolution && (
        <div className="mt-4">
          <CodeBlock code={solution} />
        </div>
      )}
    </div>
  );
}
