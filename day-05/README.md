# Day 05 – Front-End Checkpoint (Employee Mini-Dashboard)

**Goal:** Deliver a clean, responsive React + TypeScript mini-application with proper folder structure, error handling, reusable UI primitives, and tests.

## Folder structure & naming

```
src/
├── types/
│   └── employee.ts          # Domain types (Department, Employee, FetchStatus)
├── hooks/
│   └── useEmployees.ts      # Data fetching, AbortController cleanup, retry & CRUD state
├── components/
│   ├── ui/                  # Generic, domain-agnostic primitives
│   │   ├── Button.tsx + .css
│   │   ├── Input.tsx  + .css
│   │   ├── Select.tsx
│   │   ├── SummaryCard.tsx + .css
│   │   └── Table.tsx  + .css
│   └── employees/           # Domain-specific feature components
│       ├── EmployeeStats.tsx + .css
│       └── EmployeeForm.tsx  + .css
├── test/
│   └── setup.ts
├── App.tsx + App.css
└── main.tsx + index.css
```

## Design decisions (for mentor review)

1. **UI vs. Feature separation**: `components/ui/` has zero knowledge of `Employee`. `Table<T>` and `Select` accept generic/plain props so they can be reused across the capstone.
2. **Custom hook (`useEmployees`)**: Encapsulates `fetch`, `AbortController` cleanup, `retry()` on failure, and local state mutations (`addEmployee`, `removeEmployee`, `toggleStatus`) so `App.tsx` stays focused on layout and filtering.
3. **Explicit UI states**: Handles `loading`, `error` (with a Retry button), `empty` filter results, and `success` cleanly.
4. **Responsive plain CSS**: 4-column summary grid collapses to 2 columns on tablets (`<= 720px`) and 1 column on phones (`<= 420px`); table scrolls horizontally on narrow screens.
5. **Accessibility**: Explicit `<label htmlFor>`, `aria-invalid` + `aria-describedby` + `role="alert"` on validation errors, `<th scope="col">` on tables, and `:focus-visible` outlines.

## How to run

```bash
cd day-05
npm install
npm test           # Vitest + React Testing Library
npm run typecheck  # tsc --noEmit
npm run build      # production bundle
npm run dev        # → http://localhost:5173
```

## References

- https://vite.dev/guide/
- https://docs.github.com/en/pull-requests
