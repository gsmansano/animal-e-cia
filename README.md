# Animal & Cia - Centro Veterinário

A premium, high-performance static landing page for the Animal & Cia veterinary clinic located in Brumado, BA. Designed with a modern aesthetic, smooth animations, and a strict focus on local SEO and accessibility.

## 🚀 Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion 13](https://www.framer.com/motion/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/) (strict)

## 🏗 Architecture Highlights

- **Pure Static Export:** The application is configured with `output: 'export'` for maximum performance and deployment flexibility (e.g., Cloudflare Pages, GitHub Pages).
- **Strict Data Contracts:** All content (services, team, contact info) is centralized in `src/constants/content.ts` and `clinic-info.ts`, rigidly typed via TypeScript interfaces to prevent runtime errors.
- **Isolated Design System:** Visual tokens (colors, typography) live in `src/design-system/`, and reusable class strings in `src/design-system/classes.ts`, while structural layout classes remain directly inline in JSX for maximum developer readability.
- **WCAG Compliant:** Semantic HTML, ARIA attributes for interactive elements, and native image `loading`/`fetchPriority` attributes are strictly enforced.
- **Zero-Dependency Iconography:** The project strictly relies on raw SVG paths to bypass third-party icon libraries, keeping the client bundle size absolutely minimal.

## 🔄 CI/CD

A GitHub Actions pipeline is configured to automatically run on every push and pull request to the `main` branch. It enforces code quality by executing:
- **ESLint** and **TypeScript** type-checking (`tsc --noEmit`).
- **Static Export Verification** (`npm run build`) to guarantee that no dynamic server-side logic has accidentally leaked into the codebase.

## 💻 Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠 Project Structure

```text
├── src/
│   ├── app/                # Next.js App Router (page.tsx, layout.tsx)
│   ├── components/         # Modular UI Components (Hero, Services, Location, SEO, etc.)
│   ├── constants/          # Strictly typed content dictionaries
│   ├── design-system/      # Centralized visual CSS tokens
│   └── types/              # Global TypeScript interfaces
├── public/                 # Static assets (WebP images, QR code)
├── tailwind.config.ts      # Tailwind configuration and theme extension
└── next.config.ts          # Next.js configuration (static export enabled)
```

## 📦 Deployment

To build the static HTML export:

```bash
npm run build
```

The optimized static files will be generated in the `/out` directory, ready to be deployed to any static hosting provider.

## 📚 Project Documentation

```text
CLAUDE.md                   entry point for Claude Code (imports, hard rules, conventions, commands)
.docs/IN_DEVELOPMENT.md     work in flight, repo state, active risks
.docs/ARCHITECTURE.md       stable architecture rules, tagged [built] / [target]
.docs/BACKLOG.md            scored tasks
.docs/DECISIONS.md          reasons and history
.agents/logs/               session logs (private, git-ignored)
.claude/commands/           /catchup (start of session) and /wrap (end of session)
.agent/                     legacy rules, roadmap and UI spec, kept until review
```
