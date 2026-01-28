# React Starter Template

A minimal React starter with modern tooling.

## Stack

- **React 19** + TypeScript
- **Vite** - Build tool
- **React Compiler** - Automatic memoization
- **styled-components** - CSS-in-JS
- **Zod** - Schema validation
- **Biome** - Linting & formatting
- **Vitest** - Unit testing
- **Playwright** - E2E testing

## Getting Started

```bash
pnpm install
pnpm dev
```

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Check code with Biome |
| `pnpm lint:fix` | Fix lint/format issues |
| `pnpm format` | Format code |
| `pnpm test` | Run unit tests (watch) |
| `pnpm test:run` | Run unit tests once |
| `pnpm test:e2e` | Run E2E tests |
| `pnpm test:e2e:ui` | Run E2E tests with UI |

## Project Structure

```
src/
  components/   # React components (colocated styles)
  hooks/        # Custom React hooks
  utils/        # Utility functions
  schemas/      # Zod schemas
  App.tsx       # Root component
  main.tsx      # Entry point
  index.css     # Global styles
e2e/            # Playwright tests
```

## Path Aliases

Import from `src/` using the `@` alias:

```tsx
import { Button } from "@/components/Button";
import { useAuth } from "@/hooks/useAuth";
```

## Environment Variables

Copy `.env.example` to `.env.local` and update values:

```bash
cp .env.example .env.local
```

Variables prefixed with `VITE_` are exposed to the client via `import.meta.env`.

## Credits

- [Rocket icons created by Freepik - Flaticon](https://www.flaticon.com/free-icons/rocket)
