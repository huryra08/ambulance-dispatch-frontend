# 🚑 Emergency Ambulance Dispatch — Frontend

A production-style Next.js (App Router) frontend for the Emergency Ambulance
Dispatch System, built against the real backend API (Node/Express/Prisma)
— no mock data anywhere in the core workflow.

## 1. Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 14 (App Router), TypeScript, strict mode |
| Styling & UI | Tailwind CSS, shadcn/ui (Radix primitives) |
| State | TanStack Query (server state) + Zustand (sidebar/UI state) + React Context (auth) |
| Forms & Validation | React Hook Form + Zod |
| Auth | Custom JWT (access + refresh), httpOnly cookies, RBAC middleware, Google Sign-In |
| Payments | bKash + SSLCommerz (both initiated from the UI, real redirects) |
| Charts | Recharts |
| Notifications | Sonner (toasts) |
| Icons / Images | Lucide React, `next/image` |

## 2. Roles & Route Protection

Three fixed roles, matching the backend 1:1: `ADMIN`, `DRIVER` (Provider), `USER` (Customer/caller).

`src/middleware.ts` enforces this at the **route level**: it decodes the
`accessToken` cookie's JWT payload (no signature check — that's the
backend's job on every real API call) and redirects:
- No/expired token on a protected route → `/login?redirectTo=<path>`
- Wrong role for that section → that role's own home (`/admin`, `/provider`, or `/dashboard`)

Every page additionally reads the authenticated user from
`useAuth()` (`src/components/providers/auth-provider.tsx`) for **UI-level**
conditional rendering (nav items, action buttons), per the project's
"enforced at both route level and UI level" requirement.

## 3. One-Click Demo Login

`/login` has the required layout: email/password form, then three Quick
Demo Login buttons (Admin / User / Provider). Each calls
`POST /api/auth/demo-login` with `{ role }`, which looks up that role's
credentials from **server-only** env vars (`DEMO_ADMIN_EMAIL`, etc. — never
sent to the browser) and logs in exactly like a normal login.

**You must create these 3 accounts on the backend first**, then put their
credentials in `.env.local`:
- `DEMO_ADMIN_EMAIL` / `PASSWORD` → use the backend's seeded `SUPER_ADMIN_EMAIL`/`PASSWORD`
- `DEMO_USER_EMAIL` / `PASSWORD` → register a normal user through `/register` once
- `DEMO_DRIVER_EMAIL` / `PASSWORD` → have an admin create + approve a driver once (`POST /drivers`, then verify)

## 4. Google Sign-In

The `/login` page also supports Google Sign-In. Set
`NEXT_PUBLIC_GOOGLE_CLIENT_ID` in `.env.local` to the same client ID used by
the backend's `GOOGLE_CLIENT_ID`, and add the frontend's origin to the
authorized JavaScript origins in Google Cloud Console. The frontend sends
Google's ID token to `POST /api/auth/google`; the server exchanges it with
the backend and stores the returned tokens in httpOnly cookies.

## 5. Auth Architecture (why there are two API clients)

- **`src/lib/api-client.ts`** — `apiFetch()`, used by every hook in
  `src/hooks/`. Always calls this app's own `/api/proxy/*` route. The
  browser never sees the real backend origin or the raw access token.
- **`src/app/api/proxy/[...path]/route.ts`** — reads the `accessToken`
  cookie server-side and forwards the request to the real backend,
  returning its response as-is.
- **`src/lib/server-api-client.ts`** — `serverApiFetch()`, used **only**
  by Server Components / layouts (currently just the root layout, to
  fetch the current user for `AuthProvider`). Calls the backend directly.
- **`src/lib/session.ts`** — marked `import "server-only"`; reads/decodes
  the JWT cookie. Only ever imported by `server-api-client.ts`,
  `middleware.ts`, and Server Components like `navbar.tsx`.

This split exists because Next.js cannot serialize `next/headers`-dependent
code into a Client Component bundle — mixing them in one "isomorphic"
fetch helper (an earlier version of this file did exactly that) breaks
the production build. Keep this separation when adding new server-side
data fetching.

Similarly, **never pass a Lucide icon component as a prop from a Server
Component into a Client Component** (e.g. a nav-items array with
`icon: SomeLucideIcon`) — functions aren't serializable across that
boundary and it crashes static generation with a cryptic error. See
`src/components/layout/admin-sidebar.tsx` / `user-sidebar.tsx` /
`provider-sidebar.tsx` for the pattern: each role's icon-bearing nav
config is defined **inside** a small `"use client"` wrapper, never passed
down from the (Server Component) layout.

## 5. Pages (29 routes)

| Area | Routes |
|---|---|
| Public | `/`, `/about`, `/services`, `/contact`, `/faq` |
| Auth | `/login` (demo logins), `/register`, `/verify-email` |
| Admin | `/admin` (charts), `/admin/manage` (4-tab CRUD: Hospitals/Ambulances/Drivers/Users), `/admin/reports` (audit log), `/admin/profile` |
| User (Customer) | `/dashboard`, `/dashboard/requests/new` (3-step wizard), `/dashboard/requests/[id]`, `/dashboard/payments`, `/dashboard/profile` |
| Provider (Driver) | `/provider` (assigned trip + status actions), `/provider/earnings`, `/provider/profile` (availability + license photo) |
| Payment | `/payment/success`, `/payment/cancel` |
| Shared | `not-found.tsx`, `error.tsx` |

Every data-fetching route has a sibling `loading.tsx` skeleton. Every list
view renders a real empty state via `<EmptyState />` when data is empty
(handled inside `<DataTable />`). All filtering/search/pagination/tab
state lives in the URL via `useSearchParams` (e.g. `/admin/manage?tab=drivers&verificationStatus=PENDING`).

## 6. The Multi-Step Wizard

`/dashboard/requests/new` (`new-request-wizard.tsx`) is the required
complex workflow: Patient Info → Pickup Location (with a "use my current
location" geolocation button) → Priority & Review, each step validated
independently via `trigger()` before advancing, submitting one real
`POST /emergency-requests` call at the end.

## 7. Payments

`request-detail.tsx` shows **Pay with bKash** / **Pay with SSLCommerz**
buttons once a trip is `COMPLETED` and unpaid. Clicking either calls
`POST /payments/initiate` and redirects the browser to the real gateway
URL the backend returns (`bkashURL` or `GatewayPageURL`). The gateway
itself redirects back to `/payment/success` or `/payment/cancel` — the
backend has already verified the payment server-to-server by that point
(see the backend's SSLCommerz Validation API / bKash execute flow), so
these pages are purely confirmation screens.

## 8. Image Uploads

`src/components/shared/profile-form.tsx` (shared by all 3 roles' profile
pages) uploads avatars via `PATCH /users/me/avatar` with a live preview
before the upload resolves. The saved avatar appears in the shared dashboard
header for users, drivers, and admins, and in the admin user and driver lists.
`provider/profile` additionally has a license photo re-upload flow
(`PATCH /drivers/me/license-photo`) — the UI warns
that re-uploading resets verification to `PENDING`, matching the backend's
actual behavior.

## 9. Getting Started

```bash
cp .env.local.example .env.local   # fill in the backend URL, Google client ID, demo credentials
npm install
npm run dev
```

Requires the backend (Express/Prisma) running and reachable at
`NEXT_PUBLIC_API_BASE_URL`. Build was verified end-to-end with
`npx tsc --noEmit` (zero errors) and a full `npm run build` (all 29
routes compile, lint, and statically generate successfully).

## 10. Known Environment Caveat

`next/font/google` requires outbound internet access to
`fonts.googleapis.com` at build time. If you're building in a fully
offline/sandboxed CI environment, either allow that domain or switch
`src/app/layout.tsx` to `next/font/local` with a bundled font file — this
is unrelated to any application code and does not affect `npm run dev`
in a normal environment with internet access.
