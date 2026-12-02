
// import Link from "next/link";
// import type { Project } from "@/types/portfolio";

// type ProjectListProps = {
//   projects: Project[];
// };

// export function ProjectList({ projects }: ProjectListProps) {
//   if (projects.length === 0) {
//     return (
//       <div className="rounded-2xl border border-line bg-surface p-10 text-center">
//         <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/30 bg-gradient-to-br from-accent/20 to-accent-secondary/20 text-2xl font-bold text-accent">
//           {"</>"}
//         </div>

//         <h2 className="text-xl font-semibold text-foreground">
//           Your work goes here
//         </h2>

//         <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted">
//           Add project details in{" "}
//           <code className="rounded-md bg-surface-secondary px-2 py-1 text-accent-hover">
//             src/data/projects.ts
//           </code>{" "}
//           to show them here.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//       {projects.map((project, index) => (
//         <article
//           key={project.title}
//           className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-2 hover:border-accent/50 hover:shadow-[0_15px_50px_-20px_var(--accent)]"
//         >
//           {/* Decorative gradient */}
//           <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/10 blur-3xl transition-all duration-500 group-hover:bg-accent-secondary/20" />

//           {/* Project header */}
//           <div className="relative mb-7 flex items-center justify-between">
//             <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-accent/30 bg-gradient-to-br from-accent/20 to-accent-secondary/20 text-2xl font-bold text-accent transition duration-300 group-hover:scale-110">
//               {project.title.slice(0, 1).toUpperCase()}
//             </div>

//             <span className="font-mono text-sm text-subtle">
//               {String(index + 1).padStart(2, "0")}
//             </span>
//           </div>

//           {/* Project details */}
//           <div className="relative flex flex-1 flex-col">
//             <h2 className="text-xl font-bold text-foreground transition group-hover:text-accent-hover">
//               {project.title}
//             </h2>

//             <p className="mt-3 flex-1 text-sm leading-7 text-muted">
//               {project.description}
//             </p>

//             {/* Technology tags */}
//             <ul
//               className="mt-6 flex flex-wrap gap-2"
//               aria-label="Technologies"
//             >
//               {project.tags.map((tag) => (
//                 <li
//                   key={tag}
//                   className="rounded-md border border-line bg-surface-secondary px-3 py-1.5 text-xs font-medium text-muted transition hover:border-accent/40 hover:text-accent-hover"
//                 >
//                   {tag}
//                 </li>
//               ))}
//             </ul>

//             {/* Project link */}
//             {project.href && (
//               <Link
//                 className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent-hover transition hover:gap-3 hover:text-accent"
//                 href={project.href}
//                 rel="noreferrer"
//                 target="_blank"
//               >
//                 View Project
//                 <span aria-hidden="true">↗</span>
//               </Link>
//             )}
//           </div>

//           {/* Bottom gradient line */}
//           <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-accent to-accent-secondary transition-all duration-500 group-hover:w-full" />
//         </article>
//       ))}
//     </div>
//   );
// }

"use client";

import type { projects } from "@/data/projects";

type Project = (typeof projects)[number];

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <a
          key={p.title}
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          data-hover
          className="group rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-2 hover:border-accent/50"
        >
          <div className="mb-5 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/30 to-cyan-500/20 text-4xl">
            {p.emoji || "Rocket"}
          </div>
          <h3 className="text-xl font-semibold">{p.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{p.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tech.map((t: string) => (
              <span
                key={t}
                className="rounded-md bg-surface-secondary px-2 py-1 text-xs text-muted"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm font-semibold text-accent">View Code</p>
        </a>
      ))}
    </div>
  );
}