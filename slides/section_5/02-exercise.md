# Section 5: Search, Filtering & URL State

## Goal: Wire up the lessons search input

The lessons page already has working tab filters (upcoming/past/all) and the search input is rendered — but it's uncontrolled and doesn't do anything:

```tsx
// Starting point — lessons/index.tsx
<Input
  type="search"
  placeholder="Search lessons…"
  defaultValue={filters.search ?? ""}  // uncontrolled, not connected
  className="h-8 w-48"
/>
```

Make it work like the courses search.

## Tasks

* Replace `defaultValue` with a controlled `value` backed by `useRemember`
  * Use a key scoped to the course: `"lessons:search:${course.id}"`
* Wire up `onChange` — call `setSearch` and a debounced `router.get()`
* The `router.get()` call should:
  * Hit `r.courseLessons({ courseId: course.id }).url`
  * Preserve the active `scheduled` filter in the params
  * Use `preserveState`, `preserveScroll`, `replace: true`
  * Use `only: ["lessons", "filters"]` — note you need `filters` too, or it goes stale
* Update the tab links to preserve the current search in their query string

## Stretch goals

* Add a "♥ 42" count next to the favorite heart on course cards that updates in lockstep with the toggle
* The search input currently fires after 300ms. Try increasing it and notice the difference. What's the right tradeoff?
* There probably won't be enough time to implement this, but think about what it would require to save a user's searches (to suggest them the next time they visit the page). Hint: you probably want to rethink a few things about the UX.

## Resources

* [Inertia Rails docs: Partial reloads](https://inertia-rails.dev/guide/partial-reloads)
* [Inertia Rails docs: `useRemember`](https://inertia-rails.dev/guide/remembering-state)
* [Inertia Rails docs: Optimistic updates](https://inertia-rails.dev/guide/optimistic-updates)
* [Inertia Rails docs: `useHttp`](https://inertia-rails.dev/guide/http-requests)
