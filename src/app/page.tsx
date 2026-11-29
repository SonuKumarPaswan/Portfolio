
import Link from "next/link";
import {ProjectList} from "@/components/sections/project-list";
import { projects } from "@/data/projects";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/SonuKumarPaswan",
    label: "View my code",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/sonukumarpaswan/",
    label: "Connect with me",
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/zsonukumar0578/",
    label: "Problem solving",
  },
];

const services = [
  {
    number: "01",
    title: "Full Stack Development",
    description:
      "Building scalable web applications using React, Next.js, Node.js, Express.js and MongoDB.",
    tags: ["MERN", "Next.js", "TypeScript"],
  },
  {
    number: "02",
    title: "Backend & API Development",
    description:
      "Designing secure REST APIs, authentication systems, database architecture and integrations.",
    tags: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    number: "03",
    title: "DevOps & Deployment",
    description:
      "Deploying applications with Docker, CI/CD pipelines, Linux servers and Nginx.",
    tags: ["Docker", "CI/CD", "Linux"],
  },
];

const skillGroups = [
  {
    title: "Frontend",
    number: "01",
    skills: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    title: "Backend",
    number: "02",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "MongoDB", "MySQL"],
  },
  {
    title: "DevOps & Tools",
    number: "03",
    skills: ["Docker", "Git", "GitHub", "CI/CD", "Linux", "Nginx", "Kubernetes"],
  },
  {
    title: "Programming",
    number: "04",
    skills: ["Java", "Data Structures", "Algorithms", "Problem Solving"],
  },
];

const experienceHighlights = [
  "Developing full-stack web applications",
  "Building reusable frontend components",
  "Creating REST APIs and database integrations",
  "Working with authentication and admin dashboards",
  "Deploying applications on VPS environments",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">

  

      {/* HERO */}
      <section className="relative mx-auto flex min-h-[88vh] max-w-7xl items-center px-5 py-20 md:px-8">
        <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-accent/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-accent-secondary/10 blur-[140px]" />

        <div className="relative grid w-full items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted">
              <span className="h-2 w-2 animate-pulse rounded-full bg-success" />
              Available for opportunities
            </div>

            <p className="mb-4 font-mono text-sm tracking-[0.25em] text-accent">
              HELLO, I'M SONU KUMAR PASWAN
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              I build
              <span className="block bg-gradient-to-r from-accent via-accent-hover to-accent-secondary bg-clip-text text-transparent">
                digital experiences.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-muted md:text-lg">
              Full Stack Developer specializing in MERN Stack, Next.js,
              TypeScript and DevOps. I build scalable applications, robust
              backend systems and modern digital products.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#projects"
                className="rounded-full bg-gradient-to-r from-accent to-accent-secondary px-7 py-3.5 font-semibold text-white transition hover:scale-[1.03] hover:opacity-90"
              >
                Explore My Work →
              </Link>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line bg-surface px-7 py-3.5 font-semibold text-foreground transition hover:border-accent hover:text-accent-hover"
              >
                Download Resume ↓
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <span className="block text-sm font-semibold transition group-hover:text-accent-hover">
                    {social.name} ↗
                  </span>
                  <span className="text-xs text-subtle">{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* DEVELOPER CARD */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-accent/40 to-accent-secondary/40 opacity-50 blur-xl" />

            <div className="relative rounded-3xl border border-line bg-surface p-7 shadow-2xl">
              <div className="mb-8 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-danger" />
                  <span className="h-3 w-3 rounded-full bg-accent-hover" />
                  <span className="h-3 w-3 rounded-full bg-success" />
                </div>
                <span className="font-mono text-xs text-subtle">developer.ts</span>
              </div>

              <div className="space-y-4 font-mono text-sm leading-7">
                <p className="text-subtle">{"// A little about me"}</p>
                <p>
                  <span className="text-accent">const</span>{" "}
                  <span className="text-accent-secondary">developer</span> = {"{"}
                </p>
                <div className="space-y-2 pl-5">
                  <p>
                    <span className="text-muted">name:</span>{" "}
                    <span className="text-success">"Sonu Paswan"</span>,
                  </p>
                  <p>
                    <span className="text-muted">role:</span>{" "}
                    <span className="text-success">"Full Stack Developer"</span>,
                  </p>
                  <p>
                    <span className="text-muted">stack:</span> [
                  </p>
                  <div className="pl-5 text-success">
                    <p>"React.js",</p>
                    <p>"Next.js",</p>
                    <p>"Node.js",</p>
                    <p>"TypeScript",</p>
                    <p>"Docker"</p>
                  </div>
                  <p>],</p>
                  <p>
                    <span className="text-muted">passion:</span>{" "}
                    <span className="text-success">"Building products"</span>
                  </p>
                </div>
                <p>{"};"}</p>
              </div>

              <div className="mt-8 border-t border-line pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Currently learning</span>
                  <span className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs text-accent-hover">
                    DevOps & Cloud
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="scroll-mt-24 border-t border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <div className="mb-14">
            <p className="mb-3 font-mono text-sm tracking-widest text-accent">01 / ABOUT ME</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Turning ideas into <span className="text-accent">reality.</span>
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="text-lg leading-9 text-muted">
                I'm a Full Stack Developer with hands-on experience in
                developing modern web applications. I enjoy solving
                real-world problems through clean code, thoughtful
                architecture and user-focused design.
              </p>

              <p className="mt-6 text-lg leading-9 text-muted">
                My work spans frontend development, backend engineering,
                database management and application deployment. I continuously
                explore new technologies to build better and more reliable
                products.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted">Problem Solver</span>
                <span className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted">Team Collaborator</span>
                <span className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted">Continuous Learner</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.number}
                  className="rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50"
                >
                  <p className="font-mono text-sm text-accent">{service.number}</p>
                  <h3 className="mt-5 text-xl font-semibold">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{service.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-surface-secondary px-2.5 py-1 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <div className="mb-14">
            <p className="mb-3 font-mono text-sm tracking-widest text-accent">02 / TECH STACK</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Technologies I <span className="text-accent">work with.</span>
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-muted">
              Tools and technologies I use to develop, deploy and maintain
              modern web applications.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.number}
                className="rounded-2xl border border-line bg-surface p-7 transition hover:border-accent/50"
              >
                <div className="mb-7 flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{group.title}</h3>
                  <span className="font-mono text-sm text-accent">{group.number}</span>
                </div>

                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-line bg-surface-secondary px-4 py-2.5 text-sm text-muted transition hover:border-accent/40 hover:text-accent-hover"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-24 border-t border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-3 font-mono text-sm tracking-widest text-accent">03 / SELECTED WORK</p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Things I've <span className="text-accent">built.</span>
              </h2>
              <p className="mt-5 max-w-2xl leading-8 text-muted">
                A selection of projects that demonstrate my development
                experience and technical skills.
              </p>
            </div>

            <a
              href="https://github.com/SonuKumarPaswan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-accent-hover transition hover:text-accent"
            >
              More on GitHub ↗
            </a>
          </div>

          <ProjectList projects={projects} />
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <div className="mb-14">
            <p className="mb-3 font-mono text-sm tracking-widest text-accent">04 / EXPERIENCE</p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              My professional <span className="text-accent">journey.</span>
            </h2>
          </div>

          <div className="relative max-w-4xl border-l border-line pl-8">
            <div className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />

            <div className="rounded-2xl border border-line bg-surface p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold">Associate Full Stack Developer</h3>
                  <p className="mt-2 text-accent-hover">Dream Sky Airways</p>
                </div>
                <span className="rounded-full border border-accent/20 bg-accent/10 px-4 py-1.5 text-xs text-accent-hover">
                  Professional Experience
                </span>
              </div>

              <p className="mt-5 leading-8 text-muted">
                Working on full-stack web development, application features,
                backend APIs, database integration, SEO improvements and
                deployment workflows.
              </p>

              <ul className="mt-7 space-y-4">
                {experienceHighlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted">
                    <span className="text-accent">✦</span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Next.js", "React.js", "Node.js", "Express.js", "MongoDB", "SEO", "VPS"].map((skill) => (
                  <span key={skill} className="rounded-md bg-surface-secondary px-3 py-1.5 text-xs text-muted">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-24 border-t border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 md:p-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-accent-secondary/10 blur-[100px]" />

            <div className="relative mx-auto max-w-3xl text-center">
              <p className="mb-5 font-mono text-sm tracking-widest text-accent">05 / CONTACT</p>

              <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
                Have an idea?
                <span className="block bg-gradient-to-r from-accent via-accent-hover to-accent-secondary bg-clip-text text-transparent">
                  Let's build it together.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-xl leading-8 text-muted">
                I'm open to exciting opportunities, collaborations and
                challenging projects. Let's connect and create something
                meaningful.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <a
                  href="mailto:sonupaswan.dev@gmail.com"
                  className="rounded-full bg-gradient-to-r from-accent to-accent-secondary px-8 py-4 font-semibold text-white transition hover:scale-[1.03] hover:opacity-90"
                >
                  Get In Touch →
                </a>

                <a
                  href="https://www.linkedin.com/in/sonukumarpaswan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line bg-surface-secondary px-8 py-4 font-semibold transition hover:border-accent hover:text-accent-hover"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
