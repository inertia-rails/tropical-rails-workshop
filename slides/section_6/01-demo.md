# Section 6: Advanced Prop Management

## Demo: deferred stats on the course show page

### Controller

```ruby
# courses_controller.rb — show
render inertia: {
  course: serialize_course(course, include_lessons: true),
  stats: InertiaRails.defer {
    {
      enrolled_count: course.enrollments.count,
      lessons_count:  course.lessons.count,
      favorites_count: course.favorites.count
    }
  },
  enrolled_students: InertiaRails.optional {
    course.students.as_json(only: %i[id name email])
  }
}
```

### Component

```tsx
// courses/show.tsx
<Deferred data="stats" fallback={<StatsSkeleton />}>
  <div className="flex gap-8">
    {[
      { label: "Enrolled", value: stats?.enrolled_count ?? 0 },
      { label: "Lessons",  value: stats?.lessons_count  ?? 0 },
      { label: "Favorites",value: stats?.favorites_count ?? 0 },
    ].map(({ label, value }) => (
      <div key={label}>
        <p className="text-2xl font-bold">{value}</p>
        <p className="uppercase text-xs">{label}</p>
      </div>
    ))}
  </div>
</Deferred>
```

Open the network tab and watch the second XHR fire after the page renders. The skeleton shows until it resolves.

---

## Demo: optional enrolled students

The `enrolled_students` prop is `InertiaRails.optional`. It's `undefined` until someone requests it. The course show page ships two implementations; swap between them with a single import change:

```tsx
import { EnrolledStudentsVisible as EnrolledStudents } from "@/components/EnrolledStudentsVisible"
// import { EnrolledStudentsManual as EnrolledStudents } from "@/components/EnrolledStudentsManual"
```

### Manual: button-triggered

```tsx
// EnrolledStudentsManual.tsx
<Button onClick={() => router.reload({ only: ["enrolled_students"] })}>
  {students ? "Reload Students" : "Load Students"}
</Button>

{students === undefined ? (
  <p>Click "Load Students" to fetch the student list.</p>
) : (
  <StudentGrid students={students} />
)}
```

### Automatic: scroll-triggered

```tsx
// EnrolledStudentsVisible.tsx
<WhenVisible data="enrolled_students" buffer={500} fallback={<p>Loading students…</p>}>
  <StudentGrid students={students ?? []} />
</WhenVisible>
```

The server prop is identical... only the trigger changes. `<WhenVisible>` fires `router.reload({ only: ["enrolled_students"] })` when the element enters the viewport.

---

## Demo: infinite scroll on courses index

### Controller

```ruby
# courses_controller.rb — index
pagy, page_courses = pagy(courses, limit: 6)

Current.user&.favorites&.where(course: page_courses)&.load

render inertia: {
  courses: InertiaRails.scroll(pagy) { page_courses.map { serialize_course(it) } },
  # ...
}
```

### Component: swap `div` for `<InfiniteScroll>`

```tsx
// courses/index.tsx
<InfiniteScroll
  data="courses"
  buffer={400}
  className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
  loading={<div className="col-span-full text-center">Loading more courses…</div>}
>
  {courses.map((course) => <CourseCard course={course} key={course.id} />)}
</InfiniteScroll>
```

Scroll to the bottom — the next page loads and merges in. URL stays clean. Scroll position is preserved. No manual page state.
