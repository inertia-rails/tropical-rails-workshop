# Section 6: Advanced Prop Management

## Solution

### Controller

```ruby
# app/controllers/lessons_controller.rb #index
def index
  course = Course.with_lessons.find(params[:course_id])

  lessons = course.lessons
  lessons = case params[:scheduled]
            when "upcoming" then lessons.upcoming
            when "past"     then lessons.past
            else lessons
            end
  lessons = lessons.search(params[:search]) if params[:search].present?

  pagy, page_lessons = pagy(lessons, limit: 6)

  render inertia: {
    course:  course.as_json(only: %i[id title]).merge(can_edit: ...),
    lessons: InertiaRails.scroll(pagy) { page_lessons.map { |l| serialize_lesson(l) } },
    filters: { scheduled: params[:scheduled], search: params[:search] }
  }
end
```

### Component

```tsx
// app/javascript/pages/lessons/index.tsx
import { InfiniteScroll, ... } from "@inertiajs/react"

<InfiniteScroll
  data="lessons"
  buffer={400}
  className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
  loading={
    <div className="text-muted-foreground col-span-full py-8 text-center text-sm">
      Loading more lessons…
    </div>
  }
>
  {lessons.map((lesson) => (
    <LessonCard key={lesson.id} lesson={lesson} />
  ))}
</InfiniteScroll>
```

---

## Gotchas

### `InertiaRails.defer` + form on the same page

If a page has both deferred props and a form with validation errors, the deferred XHR that fires after render will wipe the validation errors. It's a partial reload that doesn't include the error state. Use `preserveErrors: true` on the deferred reload (this is the v3 default) or avoid putting forms and deferred props on the same page.

### Raw `InertiaRails.merge` vs `InertiaRails.scroll`

`InertiaRails.merge { array }` appends to a top-level array prop — use it for a manual "Load more" button. `InertiaRails.scroll(pagy)` wraps `merge` and additionally normalizes pagination metadata from Pagy or Kaminari so `<InfiniteScroll>` knows when to stop requesting more pages. Prefer `scroll` for infinite scroll. `merge` alone requires you to manage `has_more` / `next_page` yourself.

### N+1 queries

`defer`, `optional`, and `scroll` control *when* a query runs, not *how efficient* it is. An N+1 inside a deferred block still fires N+1 queries... it just does so after the initial render. Always use `includes`/`preload` when serializing associations.

### Preloading favorites after pagination

After adding `pagy`, preload favorites against the paginated set, not the full relation:

```ruby
pagy, page_courses = pagy(courses, limit: 6)
Current.user&.favorites&.where(course: page_courses)&.load  # ✓ paginated
# NOT: Current.user&.favorites&.where(course: courses)&.load  # ✗ full set
```
