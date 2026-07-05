# Learn C Programming

A free, interactive Next.js course that teaches C programming to beginners.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- **12 structured lessons** — from Hello World to structs and pointers
- **Syntax-highlighted code blocks** with copy-to-clipboard
- **Interactive exercises** with hints and solutions
- **Case studies** of real-world C projects (SQLite, Linux, Redis, and more)
- **Responsive design** with sidebar navigation on desktop

## Course Outline

1. Introduction to C
2. Your First Program
3. Variables & Data Types
4. Input & Output
5. Operators
6. Control Flow
7. Loops
8. Functions
9. Arrays
10. Strings
11. Pointers Basics
12. Structs

### Advanced · Project Structure

13. Multi-File Projects
14. Project Directory Structure
15. Makefiles & Build Systems

### Embedded Systems

16. Introduction to Embedded C
17. Memory-Mapped I/O & Registers
18. Interrupts & Real-Time Timing

### Operating Systems

19. Processes & Memory Layout
20. System Calls & the POSIX API
21. Threads & Synchronization

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- TypeScript

## Project Structure

```
src/
├── app/                  # Next.js pages
│   ├── case-studies/     # Case study list & detail routes
│   ├── lessons/          # Lesson list & dynamic routes
│   └── page.tsx          # Landing page
├── components/           # UI components
└── lib/
    ├── case-studies.ts   # Case study content
    └── lessons.ts        # Course content
```

## License

MIT
