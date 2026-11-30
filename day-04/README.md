# Day 04 – Reusable UI & Front-End Testing

**Goal:** Build reusable, accessible UI components and test form validation and list filtering with React Testing Library.

## What was built

An **Employee Directory** built from reusable UI primitives:

| Component | Purpose |
|-----------|---------|
| `components/ui/Button.tsx` | Reusable button (`primary`, `secondary`, `danger` variants, focus-visible outline) |
| `components/ui/Input.tsx` | Accessible input with `<label>`, `aria-invalid`, `aria-describedby`, and `role="alert"` error text |
| `components/ui/Table.tsx` | Generic `Table<T>` with `<th scope="col">`, screen-reader caption, and empty state |
| `components/EmployeeForm.tsx` | Controlled form with required + email validation |
| `App.tsx` | Employee list with live search filtering, clear filter, add, and remove |

## Tests

Written with **Vitest** + **React Testing Library** + **`@testing-library/user-event`**:

- `src/components/ui/Button.test.tsx` — click handling and disabled state
- `src/components/ui/Input.test.tsx` — label association and accessible error announcement
- `src/components/EmployeeForm.test.tsx` — empty field validation, invalid email validation, valid submit + reset
- `src/App.test.tsx` — filtering by department/name, clearing filter, empty search state, adding an employee

## How to run

```bash
cd day-04
npm install
npm test           # run all component & behavior tests
npm run typecheck  # tsc --noEmit
npm run dev        # → http://localhost:5173
```

## References

- https://testing-library.com/docs/
- https://www.w3.org/WAI/fundamentals/
