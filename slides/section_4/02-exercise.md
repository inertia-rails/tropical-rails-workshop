# Section 4: Auth, Authorization & Shared Data

## Goal: Add auth and authorization to the lessons pages

The `CoursesController` already has proper auth scoping and `can_*` props. Do the same for lessons.

### Starting point — LessonsController

```ruby
class LessonsController < InertiaController
  allow_unauthenticated_access  # ← too broad

  def index
    course = Course.with_lessons.find(params[:course_id])
    render inertia: {
      course: course.as_json(only: %i[id title]),  # ← no can_edit
      lessons: course.lessons.map { |l| serialize_lesson(l) }
    }
  end

  def create
    course = Course.find(params[:course_id])  # ← not scoped to current user
    # ...
  end

  def destroy
    lesson = Lesson.find(params[:id])  # ← not scoped to current user
    # ...
  end
end
```

### Starting point — lessons/index.tsx

```tsx
export default function LessonsIndex({ course, lessons }) {
  // course doesn't have can_edit yet
  // "New Lesson" button is always visible
  // page title uses <Head> directly
}
```

## Tasks

* In `LessonsController`:
  * Change `allow_unauthenticated_access` to `only: %i[index]`
  * Scope `create` to `Current.user.courses.find(...)` instead of `Course.find(...)`
  * Scope `destroy` to `Lesson.where(course: Current.user.courses).find(...)`
  * Add `can_edit: Current.user&.id == course.instructor_id` to the `index` props
* In `lessons/index.tsx`:
  * Update the `Props` interface — `course` now includes `can_edit`
  * Conditionally render the "New Lesson" button based on `course.can_edit`
  * Replace `<Head>` with `setLayoutProps({ title: ... })`

## Stretch goals

* Add an admin role: admins can edit any course or lesson regardless of ownership
* Use an authorization library (Action Policy or Pundit) to consolidate the `can_*` logic into policy classes

## Resources

* [Inertia Rails docs: Shared data](https://inertia-rails.dev/guide/shared-data)
* [Inertia Rails docs: Authorization](https://inertia-rails.dev/guide/authorization)
* [Inertia Rails docs: Layout props](https://inertia-rails.dev/guide/layouts#layout-props)
* [Rails guides: Authentication](https://guides.rubyonrails.org/security.html#authentication)
