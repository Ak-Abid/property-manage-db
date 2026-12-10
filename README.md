# Aurex Living — Property Management CRM

A premium real estate CRM dashboard built with **Next.js 16**, **React 19**, and **TypeScript**. Aurex Living helps property agents manage listings, appointments, messages, team performance, and client notifications from a single, responsive interface.

![Dashboard](./public/screenshorts/home.png)

---

## Overview

Aurex Living is a full-featured frontend CRM for real estate teams. It ships with realistic mock data (50 properties, 20 agents, 30 appointments, and more), a cohesive design system, and production-oriented patterns: server pages, client views, static generation, loading skeletons, and accessible UI primitives.

The app redirects `/` to `/dashboard` and wraps all CRM routes in a collapsible sidebar shell with dark mode support.

---

## Screenshots

### Dashboard

Overview with KPI cards, revenue analytics, property map, activity feed, and top agents.

![Dashboard — home](./public/screenshorts/home.png)

### Listings

Browse, search, filter, and sort properties in grid or list view. Each listing has a statically generated detail page.

![Listings](./public/screenshorts/listing.png)

> Add more screenshots to `public/screenshorts/` (e.g. `agents.png`, `messages.png`) and link them here as the app grows.

---

## Features

| Module             | Route            | Highlights                                                                                         |
| ------------------ | ---------------- | -------------------------------------------------------------------------------------------------- |
| **Dashboard**      | `/dashboard`     | KPI metrics, revenue charts (Recharts), property table & map, recent activity, notifications panel |
| **Listings**       | `/listings`      | Search, filters, sort, grid/list toggle, property cards with status badges                         |
| **Listing detail** | `/listings/[id]` | Image gallery, amenities, pricing, agent card, similar properties (50 SSG pages)                   |
| **Appointments**   | `/appointments`  | Calendar, day selection, status filters, upcoming appointment cards                                |
| **Messages**       | `/messages`      | Conversation list, chat window, typing indicator, online status, mobile back navigation            |
| **Notifications**  | `/notifications` | Filter tabs, read/unread, category badges (Property, Client, Appointment, Revenue)                 |
| **Agents**         | `/agents`        | Agent cards, leaderboard, sales statistics, team performance metrics                               |
| **Settings**       | `/settings`      | Profile, notifications toggles, theme (light/dark/system), language & timezone                     |

### Cross-cutting

- **Responsive layout** — Mobile sidebar sheet, adaptive grids, touch-friendly controls
- **Dark mode** — `next-themes` with system preference
- **Animations** — Framer Motion primitives with `prefers-reduced-motion` support
- **Accessibility** — ARIA labels, `aria-pressed` filters, keyboard-friendly navigation
- **Loading states** — Route-level skeletons for every CRM page
- **Error boundary** — `(crm)/error.tsx` with retry

---

## Tech Stack

| Category  | Technology                                    |
| --------- | --------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language  | TypeScript (strict)                           |
| UI        | [shadcn/ui](https://ui.shadcn.com) + Radix UI |
| Styling   | Tailwind CSS v4                               |
| Charts    | Recharts                                      |
| Motion    | Framer Motion                                 |
| Icons     | Lucide React                                  |
| Theming   | next-themes                                   |
| Font      | Inter (next/font)                             |

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or pnpm / yarn)

### Install & run

```bash
# Clone the repository
git clone <your-repo-url>
cd property-manage

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to the dashboard.

### Other scripts

```bash
npm run build       # Production build
npm run start       # Start production server
npm run lint        # ESLint
npm run type-check  # TypeScript check
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout, theme & font providers
│   ├── globals.css             # Design tokens, Tailwind theme
│   ├── page.tsx                # Redirects to /dashboard
│   └── (crm)/                  # CRM route group
│       ├── layout.tsx          # Server layout — unread counts → AppShell
│       ├── error.tsx
│       ├── dashboard/
│       ├── listings/[id]/      # SSG detail pages
│       ├── appointments/
│       ├── messages/
│       ├── notifications/
│       ├── agents/
│       └── settings/
├── components/
│   ├── shared/                 # AppShell, PageHeader, SearchInput, etc.
│   ├── ui/                     # shadcn primitives
│   ├── motion/                 # Reusable animation wrappers
│   ├── charts/                 # Recharts components
│   ├── dashboard/
│   ├── listings/
│   ├── appointments/
│   ├── messages/
│   ├── notifications/
│   ├── agents/
│   └── settings/
├── data/                       # Mock data layer (public API via index.ts)
├── lib/                        # Utils, constants, animations, formatters
└── types/                      # Domain TypeScript types

public/
└── screenshorts/               # README screenshots
    ├── home.png
    └── listing.png
```

---

## Architecture

### Server → client pattern

CRM **pages are Server Components**. They load data from `@/data` and pass props to client `*View` components for interactivity (search, filters, local state).

```
page.tsx (server)  →  data from @/data  →  DashboardView (client)
```

### Data layer

All mock data is generated at build time via `src/data/_mock.ts` and exposed through `src/data/index.ts`. Components and pages should import from `@/data`, not from `_mock.ts` directly.

| Dataset                  | Count    |
| ------------------------ | -------- |
| Properties               | 50       |
| Agents                   | 20       |
| Appointments             | 30       |
| Conversations / messages | 20 / 100 |
| Notifications            | 40       |

### Shared UI primitives

Reusable building blocks live in `src/components/shared/`:

- `PageHeader` — Consistent page titles and actions
- `SearchInput` — Accessible search fields
- `FilterPillGroup` — Filter tabs with `aria-pressed`
- `StatusPill` — Domain status badges
- `MetricCard` — KPI / metric cards with CSS hover

### Motion system

- Canonical presets: `src/lib/animations.ts`
- Wrappers: `src/components/motion/` (`FadeIn`, `StaggerChildren`, `PageTransition`, etc.)
- Card hovers use CSS `surface-card-hover` where possible to reduce client bundle size

---

## Design System

Brand tokens are defined in `src/app/globals.css`:

- **Primary** — `#111111` (near-black)
- **Accent** — `#d4a96a` (gold)
- **Background** — `#f2f2f2` shell on `#e0e0e0` outer
- **Radius** — `rounded-pill`, `rounded-shell`, `rounded-2xl` cards
- **Shadows** — `shadow-card`, `shadow-shell`

Typography uses **Inter** via `next/font` with `--font-inter` mapped to Tailwind's `font-sans`.

---

## Routes

| Path             | Description             |
| ---------------- | ----------------------- |
| `/`              | Redirect → `/dashboard` |
| `/dashboard`     | CRM overview            |
| `/listings`      | Property browse         |
| `/listings/[id]` | Property detail (SSG)   |
| `/appointments`  | Calendar & scheduling   |
| `/messages`      | Client messaging        |
| `/notifications` | Activity feed           |
| `/agents`        | Team & performance      |
| `/settings`      | Account & preferences   |

---

## Deployment

Build the app for production:

```bash
npm run build
npm run start
```

---

## License

Private project — all rights reserved unless otherwise specified.
