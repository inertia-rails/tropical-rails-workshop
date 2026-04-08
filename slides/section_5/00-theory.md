# Section 5: Search, Filtering & URL State

## URL state: query params are the right place for filters

With a React app, we have the option of filtering in memory in the JavaScript by using a local `useState` call. However, a good rule of thumb is to let Rails drive application state wherever we can. If we filter on the server, we will end up with URLs like `?category=guitar&search=jazz` which are:

* **Bookmarkable**. Users can save or share a filtered view
* **Back-button friendly**. Browser history just works
* **SSR-compatible**. Page renders correctly on cold load

A corollary to our rule of thumb above: only use local React state for things that the server doesn't care about like ephemeral UI interactions.

---

## Partial reloads

A full Inertia visit re-fetches all props. For a search that fires on every keystroke, that's wasteful. The `only` option limits what the server re-serializes:

```tsx
router.get(url, params, {
  only: ["courses"],       // only re-fetch these props
  preserveState: true,     // keep component state (input stays focused)
  preserveScroll: true,    // don't jump to top
  replace: true,           // replace history entry instead of pushing
})
```

NOTE: `only: ["courses"]` means Rails still runs the entire action. It just skips serializing everything else. It's not a cache.

---

## `useRemember`: persist state across navigations

`useState` is lost when you navigate away and come back. `useRemember` stores state in Inertia's history entry so it survives:

```tsx
const [search, setSearch] = useRemember(initialValue, "unique-key")
```

The key must be unique per route. Use something like `"courses:search"` or `"lessons:search:${course.id}"`. If two pages use the same key, their state bleeds into each other.

Question: why might we want search to be in a useState (or useRemember) call instead of triggering a request to a new URL? Doesn't this contradict what we said above?

---

## Two approaches to optimistic updates

### `router.optimistic().visit()` — full page visit

```tsx
router
  .optimistic<{ courses: Course[] }>(({ courses }) => ({
    courses: courses.map((c) =>
      c.id === course.id ? { ...c, favorited: !course.favorited } : c,
    ),
  }))
  .visit(url, { method: "post", preserveState: true, preserveScroll: true })
```

* Applies the optimistic update to page props immediately
* Sends an Inertia request to the server, props are refreshed
* On failure, Inertia automatically rolls back to the previous props

### `useHttp` — standalone API call, no page visit

```tsx
const http = useHttp({ favorited: course.favorited })

http.optimistic(() => ({ favorited: !http.data.favorited }))
http.post(url)
```

* Updates local state only — doesn't re-fetch page props
* Use when you want a lightweight API call that doesn't need a full prop refresh
* Also rolls back automatically on failure

---

Inertia only allows a single full page visit at a time. Anytime you request a page, Inertia will cancel any in flight visits. However, partial reloads and requests with optimistic updates are async and can run concurrently. Inertia tracks pending optimistic updates in a queue. Rollbacks simply remove a pending update from the queue and replay the changes in the queue to regenerate the optimistic state. When requests complete successfully, Inertia updates the "baseline" state upon which it applies the pending optimistic update. It's a really cool system!
