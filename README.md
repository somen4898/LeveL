# LeveL

**A 90-day personal operating system that gamifies habit formation through progressive difficulty, AI-powered coaching, and behavioral accountability.**

LeveL combines a 30-level Kaizen ladder, three core habit pillars, a fixed reward calendar, and an immutable reasoning mechanism into a cohesive system that adapts to each user. Three consecutive qualified days trigger an automatic level-up, progressively tightening targets or unlocking new challenges.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Core Domain Model](#core-domain-model)
- [Data Flow](#data-flow)
- [Database Design](#database-design)
- [AI Integration](#ai-integration)
- [Testing Strategy](#testing-strategy)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [Environment Variables](#environment-variables)

---

## Tech Stack

| Layer          | Technology                                                        |
| -------------- | ----------------------------------------------------------------- |
| **Framework**  | Next.js 16 (App Router) + React 19 + TypeScript (strict)          |
| **Styling**    | Tailwind CSS v4 with custom design tokens                         |
| **Database**   | Supabase (PostgreSQL + Auth + Row-Level Security)                 |
| **AI**         | Anthropic Claude API (Haiku for formatting, Sonnet for reasoning) |
| **Validation** | Zod v4 (runtime schemas + type inference)                         |
| **Forms**      | React Hook Form + @hookform/resolvers                             |
| **Testing**    | Vitest + React Testing Library                                    |
| **Quality**    | ESLint 9 + Prettier + Husky + lint-staged                         |
| **Typography** | Instrument Serif (display), Inter (UI), Geist Mono (data)         |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Next.js App Router                    │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐  ┌───────────┐ │
│  │  (auth)   │  │(onboard) │  │   (app)     │  │(continue) │ │
│  │ login     │  │ 5-step   │  │ today       │  │ day-91    │ │
│  │ signup    │  │ wizard   │  │ check-in    │  └───────────┘ │
│  └──────────┘  └──────────┘  │ quest-log   │                │
│                               │ levels      │                │
│                               │ reward-vault│                │
│                               │ codex       │                │
│                               │ settings    │                │
│                               └──────┬──────┘                │
│                                      │                       │
├──────────────────────────────────────┼───────────────────────┤
│              Server Actions          │                       │
│  ┌───────────┐ ┌────────────┐ ┌─────┴─────┐                │
│  │ close-day │ │submit-check│ │upload-photo│ ...            │
│  └─────┬─────┘ └─────┬──────┘ └─────┬─────┘                │
├────────┼──────────────┼──────────────┼───────────────────────┤
│        │    Domain Logic (pure)      │                       │
│  ┌─────┴─────┐ ┌──────┴────┐ ┌──────┴────┐                 │
│  │ day.ts    │ │ level.ts  │ │ chain.ts  │                  │
│  │ reward.ts │ │ checkin.ts│ │reasoning.ts│                 │
│  │calculator │ │invariants │ └───────────┘                  │
│  └───────────┘ └───────────┘                                │
├──────────────────────────────────────────────────────────────┤
│  ┌────────────────┐    ┌──────────────────┐                 │
│  │  Supabase       │    │  Anthropic Claude │                │
│  │  PostgreSQL+RLS │    │  Haiku + Sonnet   │                │
│  │  Auth + Storage │    │  Zod-validated    │                │
│  └────────────────┘    └──────────────────┘                 │
└──────────────────────────────────────────────────────────────┘
```

### Key Architectural Decisions

- **Pure domain layer** -- All business rules live in `lib/domain/` as pure, side-effect-free functions. Zero database imports, fully unit-testable.
- **Server Actions for mutations** -- Data writes go through Next.js Server Actions with Zod validation, keeping components thin.
- **Row-Level Security** -- Every table is RLS-protected via `auth.uid()`. No application-level access control needed.
- **Immutable audit trail** -- `reasoning_entries` and `level_history` use PostgreSQL triggers to prevent updates/deletes.
- **Dual AI model strategy** -- Fast model (Haiku) for formatting tasks, reasoning model (Sonnet) for analysis and suggestions.

---

## Project Structure

```
LeveL/
├── app/                          # Next.js App Router
│   ├── (auth)/                   #   Login / Signup (public)
│   ├── (onboarding)/             #   5-step wizard (authenticated, no run)
│   ├── (app)/                    #   Protected pages (active run)
│   │   ├── today/                #     Daily dashboard
│   │   ├── check-in/             #     Weekly weight tracking
│   │   ├── quest-log/            #     Historical day logs
│   │   │   └── [date]/           #     Individual day detail
│   │   ├── levels/               #     Progression history
│   │   ├── reward-vault/         #     Reward milestones
│   │   ├── codex/                #     Analytics & reasoning archive
│   │   └── settings/             #     Profile settings
│   ├── (continuation)/           #   Day 91+ screen
│   └── api/                      #   REST endpoints
│       ├── cron/close-day/       #     Automated day closure
│       └── dev/delete-user/      #     Dev-only user reset
│
├── components/                   # React components by feature
│   ├── today/                    #   CoreCard, OptionalRow, DayStatusPill
│   ├── checkin/                  #   CheckinFlow (weight + AI analysis)
│   ├── codex/                    #   WeightCalendar, PhotoGallery, ReasoningArchive
│   ├── modals/                   #   LevelUpModal, ClaimRewardModal, SkipReasonModal
│   ├── reward-vault/             #   RewardVaultContent
│   └── shell/                    #   Sidebar, Topbar (app chrome)
│
├── lib/                          # Shared logic
│   ├── domain/                   #   Pure business rules (no I/O)
│   │   ├── calculator.ts         #     BMR, TDEE, exercise planning
│   │   ├── day.ts                #     Day qualification evaluation
│   │   ├── level.ts              #     Level-up trigger & effects
│   │   ├── chain.ts              #     Reward window calculation
│   │   ├── checkin.ts            #     Weight trend analysis
│   │   ├── reasoning.ts          #     Skip-lock mechanism
│   │   ├── reward.ts             #     Claim eligibility
│   │   └── invariants.ts         #     Cross-cutting validation
│   ├── actions/                  #   Server Actions (mutations)
│   │   ├── close-day.ts          #     Day closure + level-up cascade
│   │   ├── submit-checkin.ts     #     Weight log + AI analysis
│   │   ├── calculate-targets.ts  #     AI-driven target refinement
│   │   ├── update-craft-subtask.ts
│   │   └── upload-photo.ts
│   ├── ai/                       #   Anthropic Claude integration
│   │   ├── index.ts              #     Public API (ai.formatActivity, ai.suggestTighten, ...)
│   │   ├── call.ts               #     API wrapper with model selection
│   │   ├── client.ts             #     Anthropic client singleton
│   │   ├── prompts.ts            #     All prompt templates
│   │   ├── schemas.ts            #     Zod schemas for AI responses
│   │   └── knowledge.ts          #     Nutrition & exercise guidelines
│   ├── schemas/                  #   Zod validation schemas
│   ├── supabase/                 #   Database client + auto-generated types
│   └── utils/                    #   Date/format helpers
│
├── supabase/migrations/          # PostgreSQL migration files
├── tests/                        # Test suite
│   ├── domain/                   #   Unit tests for all domain modules
│   └── components/               #   Component tests
└── docs/                         # Design references (brand kit, hi-fi screens)
```

---

## Core Domain Model

LeveL is built around a few interlocking concepts:

### Three Cores

Every user commits to three daily habit pillars:

- **Body** -- Physical training (e.g., strength, cardio)
- **Fuel** -- Nutrition tracking (calories, protein)
- **Craft** -- Skill development (coding, learning)

Each core has subtasks with binary (done/not done) or numeric (target value) measurements.

### Day Qualification

A day is **qualified** when:

1. All active subtasks across the 3 scheduled cores are completed
2. Locked-in optionals are completed (or the day fails)
3. Skipped optionals have valid reasoning (minimum 50 characters)

### 30-Level Kaizen Ladder

- **3 consecutive qualified days** = automatic level-up
- **Odd levels (TIGHTEN)**: Increase an existing subtask's target
- **Even levels (UNLOCK)**: Add a new optional bonus habit
- AI suggests level-up options; user chooses

### Reward System

Six fixed milestones at days 15, 30, 45, 60, 75, 90. Each has a qualification window requiring 15 qualifying days to unlock.

### Skip-Lock Mechanism

Optional habits skipped 3 times consecutively without reasoning become **locked-in** -- they must be completed the next day or the day fails.

### Reasoning Archive

Every skip reason is stored as an **immutable record** with tags (sick, tired, busy, other), creating a behavioral accountability log.

---

## Data Flow

```
┌──────────────────┐
│  Server Component │ ── async fetch ──> Supabase (RLS-scoped)
│  (app/page.tsx)   │
└────────┬─────────┘
         │ props
┌────────▼─────────┐
│ Client Component  │ ── user action ──> Server Action
│ (components/*.tsx)│                     │
└──────────────────┘                     │
                                         ▼
                              ┌──────────────────┐
                              │  Server Action    │
                              │  (lib/actions/)   │
                              │                   │
                              │  1. Zod validate  │
                              │  2. Domain logic  │
                              │  3. DB write      │
                              │  4. Revalidate    │
                              └──────────────────┘
```

- **Reads**: Server Components fetch data via Supabase server client, pass to client components as props
- **Writes**: Client components invoke Server Actions, which validate with Zod, apply domain logic, persist to Supabase, and revalidate the page
- **AI calls**: Server Actions call `lib/ai/` functions, which return Zod-parsed structured responses
- **Cron**: `/api/cron/close-day` runs on a schedule to auto-fail unclosed days

---

## Database Design

**14 tables**, all protected by Row-Level Security:

| Table               | Purpose                                               |
| ------------------- | ----------------------------------------------------- |
| `profiles`          | User settings (timezone, display name, active run)    |
| `runs`              | 90-day run lifecycle (onboarding → active → archived) |
| `cores`             | Three habit pillars per run (body, fuel, craft)       |
| `subtasks`          | Measurable tasks within each core                     |
| `optionals`         | Bonus habits that unlock via leveling                 |
| `daily_logs`        | Per-day status (in_progress, qualified, failed)       |
| `task_completions`  | Individual task results per day                       |
| `reasoning_entries` | Immutable skip justifications (min 50 chars)          |
| `level_catalogue`   | Available level effects (TIGHTEN/UNLOCK)              |
| `level_history`     | Immutable record of achieved levels                   |
| `rewards`           | Six milestone rewards with status progression         |
| `weight_checkins`   | Weekly weight measurements                            |
| `progress_photos`   | Photo uploads linked to day index                     |

**Key constraints**: Immutable tables via `prevent_update_delete()` triggers. Unique compound keys on `(run_id, log_date, day_index)`. Check constraints on all enum-like fields.

---

## AI Integration

LeveL uses Anthropic's Claude API with a dual-model strategy:

| Function                          | Model  | Purpose                                                            |
| --------------------------------- | ------ | ------------------------------------------------------------------ |
| `ai.formatActivity()`             | Haiku  | Parse user text into structured {label, measurement, target, unit} |
| `ai.suggestTighten()`             | Sonnet | Propose 3 options to increase an existing target                   |
| `ai.suggestUnlock()`              | Sonnet | Suggest a new optional habit to unlock                             |
| `ai.refineTargets()`              | Sonnet | Adjust calorie/protein targets for individual context              |
| `ai.calculateFromQuestionnaire()` | Sonnet | Full biometric calculation (Mifflin-St Jeor + activity)            |
| `ai.checkinAnalysis()`            | Sonnet | Weekly weight trend interpretation + recommendations               |

All AI responses are validated through Zod schemas before reaching the application, ensuring type safety even with non-deterministic outputs.

---

## Testing Strategy

```
tests/
├── domain/                    # Pure function unit tests
│   ├── calculator.test.ts     #   BMR, TDEE, exercise calculations
│   ├── day.test.ts            #   Day qualification logic
│   ├── level.test.ts          #   Level-up trigger rules
│   ├── chain.test.ts          #   Reward window calculations
│   ├── checkin.test.ts        #   Weight trend analysis
│   ├── reasoning.test.ts      #   Skip-lock mechanism
│   └── reward.test.ts         #   Claim eligibility
└── components/
    └── reward-window-strip.test.tsx
```

- **Domain tests are deterministic** -- pure functions, no mocks, no I/O
- **`npm run validate`** runs typecheck + lint + tests as a single gate
- **Pre-commit hooks** (Husky + lint-staged) enforce formatting on every commit

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project
- An [Anthropic API key](https://console.anthropic.com)

### Setup

```bash
# Clone and install
git clone <repo-url>
cd LeveL
npm install

# Configure environment
cp .env.local.example .env.local
# Fill in your Supabase and Anthropic credentials (see below)

# Run database migrations
npx supabase db push

# Start development server
npm run dev
```

---

## Scripts

| Command                 | Description                       |
| ----------------------- | --------------------------------- |
| `npm run dev`           | Start Next.js dev server          |
| `npm run build`         | Production build                  |
| `npm run start`         | Serve production build            |
| `npm run test`          | Run test suite once               |
| `npm run test:watch`    | Run tests in watch mode           |
| `npm run test:coverage` | Run tests with coverage report    |
| `npm run typecheck`     | TypeScript type checking          |
| `npm run lint`          | ESLint check                      |
| `npm run lint:fix`      | ESLint auto-fix                   |
| `npm run format`        | Prettier format all files         |
| `npm run format:check`  | Prettier check formatting         |
| `npm run validate`      | Typecheck + lint + test (CI gate) |

---

## Environment Variables

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# AI
ANTHROPIC_API_KEY=sk-ant-...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_MODE=dev          # "dev" or "prod"
CRON_SECRET=<your-cron-secret>    # Authenticates /api/cron/close-day
```

---

## Design System

LeveL uses a custom visual language with three font tiers and a muted, purposeful color palette:

- **Display**: Instrument Serif -- headings, level announcements
- **UI**: Inter -- body text, forms, navigation
- **Data**: Geist Mono -- numbers, measurements, tactical readouts

Colors: paper (warm white), ink (near-black), ember (orange accents), moss (green success states), rust (warning tones). Full design references in `docs/`.
