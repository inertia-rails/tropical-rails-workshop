# Section 5: Search, Filtering & URL State

## Demo: category tabs — the simple case

Category tabs are just `<Link>` components with query params. No `router.get`, no debounce, no state:

```tsx
// courses/index.tsx
<Link href={r.courses.index({ query: { category: cat, search: filters.search ?? undefined } })}>
  Guitar
</Link>
```

The controller reads `params[:category]` and filters:

```ruby
# courses_controller.rb
courses = courses.where(category: params[:category]) if params[:category].present?
```

Active state is just a comparison against the `filters` prop passed back from the server:

```tsx
variant={filters.category === cat ? "default" : "outline"}
```

Note that switching tabs preserves the current search. The search value is threaded through the tab link's query params.

---

## Demo: debounced search with partial reload

```tsx
// courses/index.tsx
const [search, setSearch] = useRemember(filters.search ?? "", "courses:search")

const debouncedSearch = useMemo(
  () =>
    debounce((value: string) => {
      router.get(
        r.courses.index().url,
        { category: filters.category ?? undefined, search: value || undefined },
        {
          preserveState: true,   // input stays focused
          preserveScroll: true,  // no scroll jump
          replace: true,         // clean history — back button skips each keystroke
          only: ["courses"],     // only re-fetch courses, not categories or can_create
        },
      )
    }, 300),
  [filters.category],  // rebuild debounce if category changes
)
```

The input is controlled via `useRemember` — value survives navigating away and back:

```tsx
<Input
  value={search}
  onChange={(e) => {
    setSearch(e.target.value)
    debouncedSearch(e.target.value)
  }}
/>
```

Here is our answer to why we choose to wire up `useState`: we need debounced search to avoid slamming our server. The server doesn't care about _every keystroke_, so we store the ephemeral UI behavior in a React state variable.

And here we use a combination of `replace: true` in the partial reload and `useRemember` for our local state so that we only track the _last_ value that the user searched in the browser's history. This creates more intuitive back button behavior for the user.

---

## Demo: two ways to favorite. `router.optimistic().visit()`

`FavoriteButtonVisit` does a full Inertia visit with an optimistic prop update:

```tsx
// components/FavoriteButtonVisit.tsx
const handleFavorite = () => {
  router
    .optimistic<{ courses: Course[] }>(({ courses }) => ({
      courses: courses.map((c) =>
        c.id === course.id ? { ...c, favorited: !course.favorited } : c,
      ),
    }))
    .visit(r.courseFavorite({ courseId: course.id }).url, {
      method: course.favorited ? "delete" : "post",
      preserveState: true,
      preserveScroll: true,
    })
}
```

The heart toggles instantly. When the server responds, props refresh. If the request fails, Inertia restores the previous props. Uncomment `sleep 1` in `FavoritesController` to see the optimistic window.

---

## Demo: two ways to favorite. `useHttp`

`FavoriteButtonHttp` uses `useHttp`: a standalone API call that doesn't trigger a page visit:

```tsx
// components/FavoriteButtonHttp.tsx
const http = useHttp({ favorited: course.favorited })

const toggle = () => {
  const willFavorite = !http.data.favorited
  http.optimistic(() => ({ favorited: willFavorite }))

  if (willFavorite) {
    http.post(r.courseFavorite({ courseId: course.id }).url)
  } else {
    http.delete(r.courseFavorite({ courseId: course.id }).url)
  }
}
```

Local state updates immediately, rollback is automatic on failure. No page props are touched. The favorited state lives entirely in `http.data`.

The server responds with JSON (`render json: { favorited: true }`) rather than a redirect, since there's no Inertia visit to respond to.

**Compare:** `router.optimistic().visit()` re-fetches page props from the server; `useHttp` doesn't. Generally, it's easier to reason about an Inertia application if data lives in the Page props. So, when might you reach for `useHttp`?

* If you fetch data from and _external_ API instead of your server.
* If there's an existing JSON API endpoint in your application that you want to communicate with.
* If there's some deeply nested data (imagine a favorite button on deeply nested comments) that would be awkward or expensive to update via props.
