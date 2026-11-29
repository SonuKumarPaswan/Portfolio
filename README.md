# Sonu Paswan — Developer Portfolio

A dark, premium, responsive developer portfolio built with **Next.js App Router, TypeScript and Tailwind CSS**. The application is designed as a Next.js full-stack project: the public website, server-side logic, contact endpoint and future content features live in one codebase.

**Production domain:** https://sonupaswan.tech  
**Current status:** Project setup and implementation in progress. The domain should be connected to the finished application only after deployment and DNS configuration.

## Product goals

- Present professional experience, technical skills and selected projects clearly.
- Make it easy for recruiters and clients to review work and contact the developer.
- Provide a fast, accessible, mobile-first experience.
- Establish a technically sound SEO foundation.
- Keep the project testable, maintainable and Docker-ready.
- Avoid unsupported claims: project features and experience must reflect actual work.

## Planned technology

| Area | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| UI | Reusable React components; accessible primitives where needed |
| Icons | Lucide React |
| Animation | CSS transitions; Motion only where it adds value |
| Validation | Zod |
| Forms | React Hook Form where client-side form state is needed |
| Database | PostgreSQL + Prisma, only for features that need persistence |
| Testing | Vitest/Jest, React Testing Library, Playwright |
| Quality | ESLint, Prettier, TypeScript |
| Containerization | Docker + Docker Compose |
| CI/CD | GitLab CI/CD or GitHub Actions (choose after repository setup) |

Versions should be pinned in `package.json` and the lockfile. Check the current Next.js documentation before upgrading major versions.

## Portfolio content

Initial sections:

1. **Home** — concise introduction, role, primary call to action and social links.
2. **About** — background, engineering approach and career focus.
3. **Skills** — grouped by frontend, backend, databases and DevOps.
4. **Experience** — verified work history and responsibilities.
5. **Projects** — selected work with concise problem, contribution, stack and links.
6. **Achievements** — verified problem-solving milestones and certificates.
7. **Contact** — validated contact form and direct contact links.
8. **Blog** — optional phase; add only when useful articles are ready.

Suggested projects to evaluate for the portfolio: Easy2Shop, Vista Global Academy, Skills Zone Academy, Dream Sky Airways and Make Own Journey. Confirm each project's public URL, contribution, current status and permission to display before publishing.

## Getting started

### Requirements

- Node.js LTS compatible with the selected Next.js version
- npm (or the package manager selected for this repository)
- Git
- Docker Desktop (optional for local container testing)

### Install

```bash
git clone <YOUR_REPOSITORY_URL>
cd sonupaswan-portfolio
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

### Environment variables

See [`.env.example`](.env.example). Never commit `.env.local`, production secrets, API keys or database credentials.

### Common scripts

The exact scripts should match `package.json`. Recommended names:

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
npm run test
npm run test:e2e
```

## Repository structure

```text
.
├── public/
│   ├── images/
│   ├── icons/
│   └── og/
├── src/
│   ├── app/
│   │   ├── (site)/
│   │   ├── api/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── ui/
│   │   └── seo/
│   ├── features/
│   │   └── contact/
│   ├── lib/
│   │   ├── env.ts
│   │   ├── metadata.ts
│   │   └── utils.ts
│   ├── data/
│   └── types/
├── docs/
├── tests/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env.example
└── README.md
```

This is the target structure, not a claim that every file already exists.

## Quality gates

Before merging or deploying:

- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`
- `npm run test:e2e` for critical user journeys
- Verify keyboard navigation, responsive layouts and reduced-motion behavior.
- Verify metadata, canonical URL, sitemap, robots rules and Open Graph image.
- Confirm that contact form validation and spam protection work.

## Deployment

Hosting is intentionally undecided. Keep the application portable and Docker-ready. Deployment documentation is in [`docs/DOCKER_DEPLOYMENT.md`](docs/DOCKER_DEPLOYMENT.md). Do not point the production domain to an unfinished build.

## Documentation index

- [Project overview](docs/PROJECT_OVERVIEW.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [SEO plan](docs/SEO.md)
- [Testing strategy](docs/TESTING.md)
- [Docker and deployment](docs/DOCKER_DEPLOYMENT.md)
- [Content checklist](docs/CONTENT_CHECKLIST.md)
- [Contributing](docs/CONTRIBUTING.md)

## License

All rights reserved unless a separate license is added. Portfolio content, personal branding, photos and project screenshots must not be reused without permission.
