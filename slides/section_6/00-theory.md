# Section 6: Advanced Prop Management

## The problem

As pages grow, some props become expensive or rarely needed:

* Aggregate stats (counts, totals) are cheap to display but require extra queries
* Related data (enrolled students) might only be shown to certain users, below the fold
* Paginated lists loading all 500 courses upfront is wasteful and may genuinely affec the user experience.

Inertia Rails gives you tools to control when props are evaluated and sent. We'll walk through 4 of them here.

---

## `InertiaRails.defer`

Load certain props only after the first render.

```ruby
render inertia: {
  course: serialize_course(course),       # arrives with the initial response
  stats: InertiaRails.defer {             # arrives in a second XHR
    {
      enrolled_count: course.enrollments.count,
      lessons_count:  course.lessons.count,
      favorites_count: course.favorites.count
    }
  }
}
```

* The initial page renders immediately with `course`
* Inertia automatically fires a second request to fetch `stats`
* On the client, `<Deferred>` renders a fallback until the data arrives

Use for: counts, aggregates, anything below the fold that slows down the initial load.

Because the deferred prop is defined within a block, none of the code inside is executed on the initial render.

---

## `InertiaRails.optional`

Load props only when they are specifically asked for.

```ruby
enrolled_students: InertiaRails.optional {
  course.students.as_json(only: %i[id name email])
}
```

* Never evaluated unless a partial reload explicitly requests it
* Stays `undefined` in the component until someone calls `router.reload({ only: ["enrolled_students"] })`

Use for: data that only some users need, expensive queries, or anything behind a "Load" button.

A real world example: render a customer survey form, but only after a certain number of clicks from the user. Defining the form props as optional props improves page performance.

---

## `InertiaRails.scroll(pagy)`

Just Works™ infinite scroll.

```ruby
pagy, page_courses = pagy(courses, limit: 6)

render inertia: {
  courses: InertiaRails.scroll(pagy) { page_courses.map { serialize_course(it) } }
}
```

* Wraps the array with pagination metadata from Pagy (or Kaminari)
* Each scroll event fetches the next page and **merges** it into the existing array
* URL updates, scroll position is preserved

On the client, swap the grid wrapper from a `div` to `<InfiniteScroll>`:

```tsx
<InfiniteScroll data="courses" buffer={400} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {courses.map((course) => <CourseCard key={course.id} course={course} />)}
</InfiniteScroll>
```

That's the full implementation! No manual pagination state needed!

---

## `<WhenVisible>` — trigger on scroll into viewport

```tsx
<WhenVisible data="enrolled_students" buffer={500} fallback={<p>Loading…</p>}>
  <StudentGrid students={students ?? []} />
</WhenVisible>
```

Uses the Intersection Observer API. When the element scrolls within `buffer` pixels of the viewport, Inertia fires `router.reload({ only: ["enrolled_students"] })` automatically.

The alternative is adding a manual button. It's the same server prop, different trigger:

```tsx
<Button onClick={() => router.reload({ only: ["enrolled_students"] })}>
  Load Students
</Button>
```

To recap:

* All of these prop types offer control over page performance.
* Optional props are defined on the server and offer the React app explicit control of when to load data. `<WhenVisible />` and manual loading buttons are examples of the types of control we have.
* Deferred props are defined server side and don't _require_ the React app to do anything, although the React app should gracefully handle having no data for the prop on the initial page load. Inertia.js also offers a `<Deferred />` component to create a nicer UX.
* Scroll props require tight coordination between the server and React app, but when set up properly things work very cleanly.
