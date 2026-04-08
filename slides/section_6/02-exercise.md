# Section 6: Advanced Prop Management

## Goal: Add infinite scroll to the lessons list

The courses index already uses `InertiaRails.scroll` + `<InfiniteScroll>`. Apply the same pattern to lessons.

### Starting point: controller

```ruby
# lessons_controller.rb  #index
render inertia: {
  course: ...,
  lessons: lessons.map { |l| serialize_lesson(l) },  # all lessons, no pagination
  filters: ...
}
```

### Starting point: component

```tsx
// lessons/index.tsx
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {lessons.map((lesson) => <LessonCard key={lesson.id} lesson={lesson} />)}
</div>
```

## Tasks

* In `LessonsController#index`:
  * Add `pagy, page_lessons = pagy(lessons, limit: 6)` after the filter logic
  * Replace the plain `.map` with `InertiaRails.scroll(pagy) { page_lessons.map { ... } }`
* In `lessons/index.tsx`:
  * Replace the `div` grid wrapper with `<InfiniteScroll data="lessons" buffer={400} ...>`
  * Import `InfiniteScroll` from `@inertiajs/react`

## Stretch goals

* Add a Reviews section to the course show page with a "Load more" button using `InertiaRails.merge`. Compare the code to `InertiaRails.scroll` and notice what `scroll` handles for you
* Add `prefetch="hover"` to the `<Link>` on each course card so navigating to a course feels instant
* One thing we didn't talk about: Once props. Read about them in the documentation and try to come up with a realistic use case that could take advantage of them. Implement it if time allows!

## Resources

* [Inertia Rails docs: Deferred props](https://inertia-rails.dev/guide/deferred-props)
* [Inertia Rails docs: Optional props](https://inertia-rails.dev/guide/partial-reloads#lazy-data-evaluation)
* [Inertia Rails docs: Infinite scroll](https://inertia-rails.dev/guide/infinite-scroll)
* [Inertia Rails docs: Once props](https://inertia-rails.dev/guide/once-props)
