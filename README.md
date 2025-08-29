# Dashboard

Dashboard is a modern, modular Nuxt 3 application.

## Features & Architecture

- **Nuxt 3**: SSR, static site generation, modular structure, auto-imports
- **TypeScript**: Strict typing, interfaces, and composables
- **Tailwind CSS**: Custom color palette, utility-first, responsive design
- **Shadcn Vue UI**: Accessible, themeable, and composable UI components (prefixed with `Ui`)
- **VueUse**: Advanced reactivity and performance
- **Pinia**: State management with persisted state
- **Vue Router**: Modern routing
- **OpenAPI**: Auto-generated API docs (Swagger & Scalar UI)
- **Prettier & ESLint**: Enforced code style

## Main Business Flows

- **Authentication**: Secure login with token-based auth
- **Dashboard**: Dashboard for authenticated users

## Project Structure

- `features/` - Modular business logic, components, containers, composables, typedefs
- `assets/css/` - Tailwind and custom CSS
- `pages/` - Nuxt pages (routing)
- `public/` - Static files (images, icons, etc.)

## Developer Workflow

### Prerequisites

- Node.js (see `.nvmrc` for version)
- npm

### Setup & Scripts

```sh
npm install           # Install dependencies
npm run dev           # Start development server
npm run build         # Build for production
npm run preview       # Preview production build
npm run lint          # Lint code
npm run typecheck     # Type-check code
npm run test          # Run tests (Vitest)
```

### Code Style & Conventions

- **TypeScript**: Functional, composable, no classes
- **Components**: `<script setup>`, PascalCase, colocated types/helpers/constants
- **Composables**: Named `useXxx`, auto-imported
- **UI**: Use Shadcn Vue (`UiButton`, `UiCard`, etc.), Tailwind for layout/colors
- **Icons**: Use Nuxt Icons (Phosphor set, e.g. `ph:plus`)
- **Images**: Use `<NuxtImg>` or `<NuxtPicture>`
- **Colors**: Only use those defined in `assets/css/tailwind.css`
- **Prettier**: Enforced with Tailwind plugin
- **VSCode**: Recommended extensions in `.vscode/extensions.json`

## Configuration

- Main config: [`nuxt.config.ts`](nuxt.config.ts)
- Tailwind CSS: [`assets/css/tailwind.css`](assets/css/tailwind.css)
- Google Fonts: Configured via `fonts` in Nuxt config
- Shadcn Vue: See `components.json` for config
