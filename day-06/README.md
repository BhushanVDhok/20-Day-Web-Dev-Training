# Day 06 – Next.js App Router

**Goal:** Understand file-based routing, shared & nested layouts, dynamic segments, and Server vs. Client Components in Next.js.

## Routes built

| Route | File | Component type | Purpose |
|-------|------|----------------|---------|
| `/` | `src/app/page.tsx` | Server | Overview summary cards |
| `/employees` | `src/app/employees/page.tsx` | Server | Employee list with profile links |
| `/employees/[id]` | `src/app/employees/[id]/page.tsx` | Server | Dynamic employee detail + `notFound()` |
| `/departments` | `src/app/departments/page.tsx` | Server | Department headcount breakdown |

## Layouts & Client Component

- `src/app/layout.tsx` — Root layout with shared header, navigation, and footer
- `src/app/employees/layout.tsx` — Nested layout for `/employees/*` with section sub-bar
- `src/components/Navbar.tsx` — `'use client'` component using `usePathname()` to highlight the active route

## How to run

```bash
cd day-06
npm install
npm run typecheck  # tsc --noEmit
npm run build      # production build
npm run dev        # → http://localhost:3000
```

## References

- https://nextjs.org/learn
- https://nextjs.org/docs/app
