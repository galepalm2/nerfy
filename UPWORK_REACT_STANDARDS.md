# React.js Standards & Best Practices
### Reference for Upwork Clients & Proposals

---

## What This Repo Demonstrates

Every pattern in this codebase maps to something Upwork clients — and the top-rated React
developers they hire — consistently expect. The sections below explain the "why" behind each
decision so you can speak to them confidently in proposals and interviews.

---

## 1. TypeScript Everywhere

**What clients want:** Fewer production bugs, self-documenting components, safe refactors.

```ts
// Bad — runtime surprise when the API changes
function Button({ onClick, children }) { ... }

// Good — contract is enforced at compile time
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  loading?: boolean
}
```

**Upwork signal:** TypeScript is the #1 filter in React job postings. Listing it first in your
skills section (not buried under plain JS) increases proposal relevance scores.

---

## 2. Functional Components + Hooks Only

React class components are legacy. Every component in this repo uses functions and hooks.
Clients who have existing codebases with classes expect you to migrate them forward, not
reinforce the old pattern.

**Exception:** `ErrorBoundary` — React still requires a class component for this specific feature.
Knowing this exception (and explaining it) signals senior-level understanding.

---

## 3. Custom Hooks — Extract Reusable Logic

```
src/hooks/
  useLocalStorage.ts   — persist state across reloads
  useDebounce.ts       — rate-limit user input
  useFetch.ts          — data fetching with abort/cleanup
  useWindowSize.ts     — responsive layout logic
  useForm.ts           — lightweight form state
```

**Rule of thumb:** If the same `useState + useEffect` pattern appears in two components, it
belongs in a custom hook. This is the pattern Upwork clients most often cite as missing from
junior developers' work.

---

## 4. Performance Patterns

| Pattern | Where | Why |
|---|---|---|
| `React.memo` | Button, Card, SearchInput | Skips re-render when props haven't changed |
| `useMemo` | SuitCatalog filter | Expensive computation runs once per dependency change |
| `useCallback` | Event handlers passed as props | Stable reference prevents child re-renders |
| `React.lazy` + `Suspense` | App.tsx page imports | Splits bundle so the initial load only delivers what's needed |
| IntersectionObserver | LazyImage | Images load only when entering the viewport |

**What NOT to do:** Don't memo everything by default. Profile first (`React DevTools Profiler`),
then optimize. Premature optimization is a red flag for senior reviewers.

---

## 5. Context + useReducer (Not Redux for Small Apps)

For app-wide state like theme, auth, or cart:
- Use `createContext` + `useReducer` — no extra dependencies
- Export a typed custom hook (`useTheme()`) instead of raw `useContext` — enforces provider usage
- Use `useMemo` on the context value to prevent all consumers re-rendering on every provider render

Only reach for Redux Toolkit when you have complex async flows (RTK Query) or shared state
that spans many disconnected subtrees.

---

## 6. Component Architecture

```
components/
  ui/           — Stateless, reusable building blocks (Button, Card, Input)
  patterns/     — Structural wrappers (ErrorBoundary, AsyncBoundary, LazyImage)
  features/     — Business-logic components (SuitCatalog, CheckoutForm)
pages/          — Route-level components, composed from features
context/        — Global state providers
hooks/          — Shared stateful logic
utils/          — Pure functions (formatters, cn, slugify)
types/          — Shared TypeScript interfaces
```

Each component folder contains:
- `ComponentName.tsx` — the component
- `ComponentName.test.tsx` — co-located tests
- `index.ts` — single export point (prevents deep import paths)

---

## 7. Accessibility (a11y)

Upwork enterprise clients increasingly require WCAG 2.1 AA compliance. Basics that matter most:

- Use semantic HTML (`<button>` not `<div onClick>`)
- `aria-busy` on loading states
- `aria-label` / `role="alert"` on dynamic content
- `focus-visible` ring styles (keyboard navigation)
- `forwardRef` on interactive components so parent can manage focus

---

## 8. Testing with Vitest + React Testing Library

**Philosophy:** Test behavior, not implementation.

```ts
// Bad — brittle, tests internals
expect(component.state.isLoading).toBe(false)

// Good — tests what the user experiences
expect(screen.getByRole('button')).not.toBeDisabled()
```

Coverage targets for Upwork projects:
- Unit tests for all custom hooks
- Component tests for UI components (render, interaction, edge cases)
- Integration tests for feature components

---

## 9. Folder Naming Conventions

| Item | Convention | Example |
|---|---|---|
| Components | PascalCase | `Button.tsx` |
| Hooks | camelCase + `use` prefix | `useDebounce.ts` |
| Utils | camelCase | `formatters.ts` |
| Types | `index.ts` in `/types` | `types/index.ts` |
| Pages | PascalCase | `SuitCatalog.tsx` |

---

## 10. Upwork Profile Checklist

These practices directly map to what top-rated React developers demonstrate:

- [ ] **Title:** "React.js & TypeScript Developer" — specific, searchable, not generic
- [ ] **Overview first line:** Lead with the client's outcome, not your credentials
  - Weak: "I have 5 years of React experience"
  - Strong: "I build fast, accessible React apps that convert — without the re-work"
- [ ] **Specialization:** Pick a vertical (e-commerce, SaaS dashboards, fintech) and speak to it
- [ ] **Portfolio:** Link to this repo. Annotate what each pattern solves for clients.
- [ ] **Skills listed:** React, TypeScript, Next.js, Tailwind CSS, Vitest, REST APIs, GraphQL
- [ ] **Rate:** Don't race to the bottom — Upwork's algorithm favors profiles that win at $60+/hr
- [ ] **Response time:** Under 2 hours matters more than rate for initial contract awards
- [ ] **Proposals:** First 2 lines address the client's specific problem. Never copy-paste.

---

## Suit Business Trade Angle

If approaching TikTok/social commerce menswear sellers as clients, their typical React needs:

| Need | Solution |
|---|---|
| Custom storefront beyond TikTok | Next.js e-commerce with Shopify Storefront API |
| Measurement intake form | React Hook Form + validation + backend storage |
| Lookbook / catalog page | Lazy-loaded image grid, filter/search (like SuitCatalog.tsx) |
| Order tracking page | useFetch polling + status timeline component |
| Mobile-first UX | Tailwind responsive grid, touch-friendly interactions |
| WhatsApp/social CTA integration | Floating action buttons, share API |

**Pitch angle:** "You're already selling on TikTok. A custom site gives you full-margin repeat
orders and customer data you don't own on TikTok. I can have a working catalog up in a week."

---

## Sources Referenced

- [Upwork Freelancer Profile Tips](https://www.upwork.com/resources/freelancer-profile-tips)
- [React Best Practices 2025 — Technostacks](https://technostacks.com/blog/react-best-practices/)
- [React Design Patterns — Telerik](https://www.telerik.com/blogs/react-design-patterns-best-practices)
- [React & Next.js Modern Best Practices — Strapi](https://strapi.io/blog/react-and-nextjs-in-2025-modern-best-practices)
- [React Performance Optimization — DEV Community](https://dev.to/alex_bobes/react-performance-optimization-15-best-practices-for-2025-17l9)
- [How to Be Successful on Upwork 2025 — GigRadar](https://gigradar.io/blog/how-to-be-successful-on-upwork)
- [React Developer Skills 2025 — TealHQ](https://www.tealhq.com/skills/react-developer)
