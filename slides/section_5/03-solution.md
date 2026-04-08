# Section 5: Search, Filtering & URL State

## Solution

```tsx
// app/javascript/pages/lessons/index.tsx

import { Link, router, setLayoutProps, useRemember } from "@inertiajs/react"
import { useMemo, useState } from "react"
import { debounce } from "@/lib/debounce"

export default function LessonsIndex({ course, lessons, filters }: Props) {
  setLayoutProps({ title: `Lessons — ${course.title}` })
  const [open, setOpen] = useState(false)

  const [search, setSearch] = useRemember(
    filters.search ?? "",
    `lessons:search:${course.id}`,  // scoped to this course
  )

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        router.get(
          r.courseLessons({ courseId: course.id }).url,
          {
            scheduled: filters.scheduled ?? undefined,
            search: value || undefined,
          },
          {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            only: ["lessons", "filters"],  // filters must be included or it goes stale
          },
        )
      }, 300),
    [filters.scheduled, course.id],
  )

  // Controlled input:
  <Input
    value={search}
    onChange={(e) => {
      setSearch(e.target.value)
      debouncedSearch(e.target.value)
    }}
  />

  // Tab links preserve current search:
  <Link
    href={r.courseLessons(
      { courseId: course.id },
      { query: { scheduled, search: filters.search ?? undefined } },
    )}
  >
```

---

## Gotchas

### Include `filters` in `only`

```tsx
only: ["lessons", "filters"]
```

If you only reload `lessons` but not `filters`, the `filters` prop goes stale — the active tab highlight will be wrong after a search. Any prop that the component uses to derive UI state needs to be in the `only` list.

### `useRemember` key must be unique per route

```tsx
// Bad — two different lesson pages share state
useRemember(value, "lessons:search")

// Good — scoped to the specific course
useRemember(value, `lessons:search:${course.id}`)
```

If two pages use the same `useRemember` key, navigating between them will bleed state from one into the other.

### `replace: true` keeps history clean

Without `replace: true`, every keystroke pushes a new history entry. The user would have to hit back dozens of times to leave the page. Use `replace: true` for any high-frequency navigation like search.

### `only` skips serialization, not the action

`only: ["courses"]` doesn't short-circuit the controller action. Rails still runs it fully. It just tells Inertia not to serialize or send the other props. Don't rely on it for performance of expensive queries; optimize those separately.

### Array query params

Rails and Inertia format array query params differently. If you pass an array, you may see `test[0]=a&test[1]=b` instead of `test[]=a&test[]=b`. Use scalar filter values where possible, or configure `forceIndicesArrayFormatInFormData` to match your backend expectations.
