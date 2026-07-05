export type CaseStudyCategory =
  | "embedded"
  | "operating-systems"
  | "infrastructure"
  | "database";

export type CaseStudySection = {
  title: string;
  content: string;
  code?: string;
  tip?: string;
  warning?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  category: CaseStudyCategory;
  summary: string;
  tags: string[];
  year: string;
  sections: CaseStudySection[];
  takeaways: string[];
  relatedLessons: { slug: string; title: string }[];
  links?: { label: string; url: string }[];
};

export const caseStudyCategoryMeta: Record<
  CaseStudyCategory,
  { label: string; badgeClass: string; cardClass: string; iconClass: string }
> = {
  embedded: {
    label: "Embedded",
    badgeClass: "bg-amber-500/15 text-amber-300",
    cardClass:
      "border-amber-900/30 bg-amber-950/10 hover:border-amber-800/50 hover:bg-amber-950/20",
    iconClass: "bg-amber-950/50 text-amber-400",
  },
  "operating-systems": {
    label: "Operating Systems",
    badgeClass: "bg-emerald-500/15 text-emerald-300",
    cardClass:
      "border-emerald-900/30 bg-emerald-950/10 hover:border-emerald-800/50 hover:bg-emerald-950/20",
    iconClass: "bg-emerald-950/50 text-emerald-400",
  },
  infrastructure: {
    label: "Infrastructure",
    badgeClass: "bg-violet-500/15 text-violet-300",
    cardClass:
      "border-violet-900/30 bg-violet-950/10 hover:border-violet-800/50 hover:bg-violet-950/20",
    iconClass: "bg-violet-950/50 text-violet-400",
  },
  database: {
    label: "Database",
    badgeClass: "bg-sky-500/15 text-sky-300",
    cardClass:
      "border-sky-900/30 bg-sky-950/10 hover:border-sky-800/50 hover:bg-sky-950/20",
    iconClass: "bg-sky-950/50 text-sky-400",
  },
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "sqlite",
    title: "SQLite",
    subtitle: "The most deployed database engine in the world",
    category: "database",
    summary:
      "SQLite is a self-contained, serverless SQL database written in C. It ships in every smartphone, browser, and countless applications — all in under 700 KB of library code.",
    tags: ["Embedded", "Single-file library", "ACID", "Cross-platform"],
    year: "2000 — present",
    sections: [
      {
        title: "Why C?",
        content:
          "SQLite was designed to be embedded directly into applications with zero configuration. C gives SQLite predictable memory usage, no runtime dependencies, and the ability to compile on virtually any platform — from mainframes to microcontrollers.",
      },
      {
        title: "Architecture at a glance",
        content:
          "Unlike client-server databases, SQLite runs in-process. Your application calls the C API directly; there is no separate server process, no socket overhead, and no inter-process communication.",
        code: `/* Typical usage — the entire DB is one function call chain */
#include <sqlite3.h>

sqlite3 *db;
sqlite3_open("app.db", &db);

sqlite3_exec(db, "CREATE TABLE users (id INTEGER, name TEXT);", NULL, NULL, NULL);
sqlite3_exec(db, "INSERT INTO users VALUES (1, 'Alice');", NULL, NULL, NULL);

sqlite3_close(db);`,
      },
      {
        title: "The amalgamation model",
        content:
          "SQLite distributes as a single sqlite3.c file (the \"amalgamation\") containing the entire library. You drop it into any project and compile — no complex dependency management. This is a deliberate design choice that makes integration trivial for embedded and mobile targets.",
        tip: "The amalgamation is a masterclass in project structure: one translation unit means the compiler can optimize across the entire library.",
      },
      {
        title: "Pager and B-tree layers",
        content:
          "Under the hood, SQLite stores data in fixed-size pages (typically 4 KB) managed by a pager layer that handles caching, journaling, and crash recovery. Tables and indexes are B-trees stored in those pages. Understanding this stack connects directly to pointers, structs, and memory management from the course.",
      },
      {
        title: "Where you'll find it",
        content:
          "iOS and Android use SQLite for app storage. Firefox and Chrome use it for bookmarks and history. Airbus aircraft use it for flight data. If you've used a phone, you've run SQLite.",
      },
    ],
    takeaways: [
      "A well-structured C library can ship as a single file and run everywhere.",
      "In-process design eliminates network latency for local data access.",
      "Careful memory and I/O management makes C ideal for resource-constrained targets.",
    ],
    relatedLessons: [
      { slug: "multi-file-projects", title: "Multi-File Projects" },
      { slug: "pointers", title: "Pointers Basics" },
      { slug: "embedded-introduction", title: "Introduction to Embedded C" },
    ],
    links: [
      { label: "SQLite Documentation", url: "https://www.sqlite.org/docs.html" },
      { label: "Architecture", url: "https://www.sqlite.org/arch.html" },
    ],
  },
  {
    slug: "linux-kernel",
    title: "Linux Kernel",
    subtitle: "The operating system that runs the cloud",
    category: "operating-systems",
    summary:
      "The Linux kernel is a monolithic C codebase of over 30 million lines that manages processes, memory, devices, and networking for everything from wristwatches to supercomputers.",
    tags: ["Kernel", "Processes", "Memory management", "Device drivers"],
    year: "1991 — present",
    sections: [
      {
        title: "Why C?",
        content:
          "When Linus Torvalds started Linux in 1991, C was the only practical language for OS development. Today, the kernel remains overwhelmingly C (with some Rust being introduced) because it needs direct hardware access, fine-grained memory control, and zero runtime overhead.",
      },
      {
        title: "Monolithic but modular",
        content:
          "Linux is a monolithic kernel — all core services run in kernel space — but it's built from loadable modules. Device drivers, filesystems, and network protocols can be compiled as .ko modules and loaded at runtime without rebooting.",
        code: `/* Simplified view of a character device driver init */
#include <linux/module.h>
#include <linux/fs.h>

static int my_open(struct inode *inode, struct file *file) {
    return 0;
}

static struct file_operations fops = {
    .owner = THIS_MODULE,
    .open  = my_open,
};

static int __init mydriver_init(void) {
    register_chrdev(MAJOR_NUM, "mydev", &fops);
    return 0;
}

module_init(mydriver_init);`,
        tip: "Kernel code uses a restricted C environment — no libc, no floating point in many contexts, and every allocation must be explicit.",
      },
      {
        title: "Process and memory management",
        content:
          "The kernel's process scheduler decides which thread runs on each CPU core. The memory management unit (MMU) gives each process a virtual address space — exactly the fork/exec and virtual memory concepts from the OS lessons, implemented at scale for millions of processes across a data center.",
      },
      {
        title: "System call interface",
        content:
          "User programs interact with the kernel through system calls — the same open(), read(), write(), fork(), and mmap() interfaces covered in the course. glibc wraps these raw syscalls into the POSIX API developers use every day.",
      },
      {
        title: "Scale and contribution model",
        content:
          "Thousands of developers contribute via mailing lists and git. Strict coding style, review culture, and automated testing keep quality high across architectures from ARM to x86 to RISC-V.",
        warning:
          "Kernel programming has no safety net — a bug can crash the entire machine. This is why the kernel community is conservative about changes.",
      },
    ],
    takeaways: [
      "Operating system concepts from the course map directly to real kernel subsystems.",
      "C's lack of runtime overhead makes it the default for code that runs in kernel space.",
      "Modularity can be achieved in a monolithic design through loadable kernel modules.",
    ],
    relatedLessons: [
      { slug: "processes-and-memory", title: "Processes & Memory Layout" },
      { slug: "system-calls", title: "System Calls & the POSIX API" },
      { slug: "threads-and-synchronization", title: "Threads & Synchronization" },
    ],
    links: [
      { label: "Kernel Newbies", url: "https://kernelnewbies.org/" },
      { label: "Linux Source", url: "https://github.com/torvalds/linux" },
    ],
  },
  {
    slug: "redis",
    title: "Redis",
    subtitle: "An in-memory data store built for speed",
    category: "infrastructure",
    summary:
      "Redis is a single-threaded, event-driven C server that serves data structures over the network at microsecond latency — powering caching, sessions, and real-time features for companies worldwide.",
    tags: ["Event loop", "Data structures", "Networking", "Single-threaded"],
    year: "2009 — present",
    sections: [
      {
        title: "Why C?",
        content:
          "Redis targets sub-millisecond response times on millions of operations per second. C eliminates GC pauses and runtime overhead. Every byte of memory and every CPU cycle is accounted for — critical when your entire dataset lives in RAM.",
      },
      {
        title: "Single-threaded event loop",
        content:
          "Redis uses one thread to handle all client requests via an event loop (epoll on Linux, kqueue on macOS). Instead of spawning a thread per connection, it multiplexes thousands of clients on a single thread — avoiding lock contention entirely.",
        code: `/* Conceptual event loop pattern used by Redis */
while (!server_stop) {
    // Wait for I/O events (new data, socket ready to write)
    aeMain(server.el);

    // Process expired keys, replication, background tasks
    beforeSleep(server);
}`,
        tip: "Single-threaded doesn't mean slow — avoiding locks and context switches often beats multi-threaded designs for I/O-bound workloads.",
      },
      {
        title: "Data structures as the product",
        content:
          "Redis exposes native C data structures over the wire: strings, linked lists, hash tables, sorted sets, and more. The sds (Simple Dynamic String) library is a famous example of a custom C abstraction that improves on raw char* strings.",
        code: `/* Simplified sds concept — length is stored with the buffer */
struct sdshdr {
    int len;       // used length
    int free;      // unused capacity
    char buf[];    // flexible array member
};`,
      },
      {
        title: "Persistence without a database server",
        content:
          "Redis offers RDB snapshots and AOF logging for durability — implemented as background fork() + copy-on-write, connecting directly to OS process and memory concepts. The child process writes memory to disk while the parent keeps serving requests.",
      },
    ],
    takeaways: [
      "Custom C data structures can be a product's core competitive advantage.",
      "An event loop is a powerful pattern for high-concurrency network servers.",
      "fork() and copy-on-write enable clever persistence strategies without blocking.",
    ],
    relatedLessons: [
      { slug: "system-calls", title: "System Calls & the POSIX API" },
      { slug: "processes-and-memory", title: "Processes & Memory Layout" },
      { slug: "arrays", title: "Arrays" },
    ],
    links: [
      { label: "Redis Documentation", url: "https://redis.io/docs/" },
      { label: "Source Code", url: "https://github.com/redis/redis" },
    ],
  },
  {
    slug: "freertos",
    title: "FreeRTOS",
    subtitle: "A real-time kernel for microcontrollers",
    category: "embedded",
    summary:
      "FreeRTOS is a free, open-source real-time operating system kernel written in C that runs on hundreds of microcontroller architectures — found in IoT devices, medical equipment, and industrial controllers.",
    tags: ["RTOS", "Scheduling", "Microcontrollers", "IoT"],
    year: "2003 — present",
    sections: [
      {
        title: "Why C?",
        content:
          "Microcontrollers have kilobytes of RAM and megahertz clock speeds. FreeRTOS is written in C because it must compile to tiny binaries, run without an MMU, and give developers direct control over interrupt latency and stack sizes.",
      },
      {
        title: "Tasks instead of processes",
        content:
          "FreeRTOS manages tasks — lightweight threads sharing one address space. Each task has its own stack and priority. The scheduler preempts lower-priority tasks when a higher-priority one becomes ready.",
        code: `/* Create two tasks with different priorities */
void vSensorTask(void *pvParameters) {
    for (;;) {
        read_sensor();
        vTaskDelay(pdMS_TO_TICKS(100));
    }
}

void vControlTask(void *pvParameters) {
    for (;;) {
        update_actuator();
        vTaskDelay(pdMS_TO_TICKS(10));
    }
}

xTaskCreate(vSensorTask,  "Sensor",  256, NULL, 1, NULL);
xTaskCreate(vControlTask, "Control", 256, NULL, 2, NULL);
vTaskStartScheduler();`,
      },
      {
        title: "Queues and synchronization",
        content:
          "Tasks communicate through queues, semaphores, and mutexes — the same synchronization primitives from the OS lessons, but implemented in a few kilobytes for bare-metal hardware. An ISR can send data to a queue; a task reads it without busy-waiting.",
        warning:
          "Stack overflow is the most common FreeRTOS bug. Each task's stack size must be measured, not guessed — use uxTaskGetStackHighWaterMark() to check.",
      },
      {
        title: "Portability across MCUs",
        content:
          "FreeRTOS separates portable kernel code from architecture-specific port layers. The same task and queue API works on ARM Cortex-M, ESP32, AVR, and dozens of other targets — a direct application of the multi-file project structure and header/source separation patterns.",
      },
    ],
    takeaways: [
      "An RTOS brings threads and synchronization to hardware too small for Linux.",
      "Priority-based scheduling meets hard and soft real-time requirements.",
      "Portability comes from clean separation of portable and platform-specific code.",
    ],
    relatedLessons: [
      { slug: "interrupts-and-timing", title: "Interrupts & Real-Time Timing" },
      { slug: "memory-mapped-io", title: "Memory-Mapped I/O & Registers" },
      { slug: "threads-and-synchronization", title: "Threads & Synchronization" },
    ],
    links: [
      { label: "FreeRTOS Docs", url: "https://www.freertos.org/Documentation.html" },
      { label: "Source Code", url: "https://github.com/FreeRTOS/FreeRTOS-Kernel" },
    ],
  },
  {
    slug: "nginx",
    title: "nginx",
    subtitle: "A web server built to handle millions of connections",
    category: "infrastructure",
    summary:
      "nginx powers over a third of the world's busiest websites. Its event-driven, multi-process C architecture serves static content and proxies requests with minimal memory per connection.",
    tags: ["Web server", "Event-driven", "Reverse proxy", "High concurrency"],
    year: "2004 — present",
    sections: [
      {
        title: "Why C?",
        content:
          "nginx was created to solve the C10K problem — handling 10,000 concurrent connections on one server. C provides the low-level socket control, memory efficiency, and predictable performance needed to serve millions of requests without proportional memory growth.",
      },
      {
        title: "Master-worker process model",
        content:
          "nginx uses a master process that reads configuration and manages worker processes. Each worker is a separate process (forked, not threaded) running an event loop — combining process isolation from the OS lessons with event-driven I/O from systems programming.",
        code: `/* Simplified nginx startup flow */
int main(int argc, char *argv[]) {
    // Read nginx.conf, bind ports (requires root)
    init_cycle();

    // Fork worker processes
    for (i = 0; i < worker_processes; i++) {
        if (fork() == 0) {
            worker_process_cycle();  // never returns
        }
    }

    // Master monitors workers, handles signals
    master_process_cycle();
}`,
      },
      {
        title: "Non-blocking I/O",
        content:
          "Each worker handles thousands of connections without a thread per client. Sockets are set to non-blocking mode; the event loop reads/writes when data is ready. A slow client never blocks others — a fundamental difference from thread-per-connection servers.",
        tip: "This is the same epoll/kqueue pattern used by Redis and Node.js — nginx pioneered it at web scale.",
      },
      {
        title: "Modular configuration",
        content:
          "nginx's configuration maps URLs to handlers through a modular C architecture. Each module (HTTP, mail, stream) registers callbacks for phases of request processing — a clean application of function pointers and struct-based dispatch in C.",
      },
    ],
    takeaways: [
      "Process-per-worker provides crash isolation without thread synchronization complexity.",
      "Non-blocking I/O plus an event loop scales far beyond thread-per-connection models.",
      "Modular C design lets nginx extend behavior without modifying core code.",
    ],
    relatedLessons: [
      { slug: "processes-and-memory", title: "Processes & Memory Layout" },
      { slug: "system-calls", title: "System Calls & the POSIX API" },
      { slug: "functions", title: "Functions" },
    ],
    links: [
      { label: "nginx Documentation", url: "https://nginx.org/en/docs/" },
      { label: "Source Code", url: "https://github.com/nginx/nginx" },
    ],
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

export function getAdjacentCaseStudies(slug: string): {
  prev: CaseStudy | null;
  next: CaseStudy | null;
} {
  const index = caseStudies.findIndex((c) => c.slug === slug);
  return {
    prev: index > 0 ? caseStudies[index - 1] : null,
    next: index < caseStudies.length - 1 ? caseStudies[index + 1] : null,
  };
}
