"use client";

import { useState } from "react";

type CodeBlockProps = {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
};

function highlightC(code: string): string {
  const keywords = new Set([
    "int",
    "float",
    "double",
    "char",
    "void",
    "return",
    "if",
    "else",
    "for",
    "while",
    "do",
    "switch",
    "case",
    "break",
    "continue",
    "struct",
    "typedef",
    "const",
    "include",
    "define",
    "sizeof",
  ]);

  return code
    .split("\n")
    .map((line) => {
      if (line.trim().startsWith("#")) {
        return `<span class="text-purple-400">${escapeHtml(line)}</span>`;
      }

      if (line.trim().startsWith("//")) {
        return `<span class="text-zinc-500">${escapeHtml(line)}</span>`;
      }

      let result = "";
      let i = 0;

      while (i < line.length) {
        if (line[i] === '"') {
          let str = '"';
          i++;
          while (i < line.length && line[i] !== '"') {
            if (line[i] === "\\") {
              str += line[i] + line[i + 1];
              i += 2;
            } else {
              str += line[i];
              i++;
            }
          }
          if (i < line.length) {
            str += '"';
            i++;
          }
          result += `<span class="text-emerald-400">${escapeHtml(str)}</span>`;
        } else if (line[i] === "'") {
          let str = "'";
          i++;
          while (i < line.length && line[i] !== "'") {
            str += line[i];
            i++;
          }
          if (i < line.length) {
            str += "'";
            i++;
          }
          result += `<span class="text-emerald-400">${escapeHtml(str)}</span>`;
        } else if (/[a-zA-Z_]/.test(line[i])) {
          let word = "";
          while (i < line.length && /[a-zA-Z0-9_]/.test(line[i])) {
            word += line[i];
            i++;
          }
          if (keywords.has(word)) {
            result += `<span class="text-sky-400">${word}</span>`;
          } else if (/^\d/.test(word) || word === "NULL") {
            result += `<span class="text-amber-400">${word}</span>`;
          } else {
            result += escapeHtml(word);
          }
        } else if (/[0-9]/.test(line[i])) {
          let num = "";
          while (i < line.length && /[0-9.xXa-fA-F]/.test(line[i])) {
            num += line[i];
            i++;
          }
          result += `<span class="text-amber-400">${num}</span>`;
        } else {
          result += escapeHtml(line[i]);
          i++;
        }
      }

      return result;
    })
    .join("\n");
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function CodeBlock({
  code,
  language = "c",
  showLineNumbers = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split("\n");
  const highlighted = highlightC(code);

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="group relative my-4 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2">
        <span className="font-mono text-xs text-zinc-500">{language}</span>
        <button
          onClick={handleCopy}
          className="rounded-md px-2 py-1 text-xs text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-sm leading-relaxed text-zinc-300">
          {showLineNumbers ? (
            <code className="flex">
              <span className="mr-4 select-none text-right text-zinc-600">
                {lines.map((_, i) => (
                  <span key={i} className="block">
                    {i + 1}
                  </span>
                ))}
              </span>
              <span
                dangerouslySetInnerHTML={{ __html: highlighted }}
                className="flex-1 whitespace-pre"
              />
            </code>
          ) : (
            <code
              dangerouslySetInnerHTML={{ __html: highlighted }}
              className="whitespace-pre"
            />
          )}
        </pre>
      </div>
    </div>
  );
}
