# Section 4: Auth, Authorization & Shared Data

## Solution

### LessonsController

```ruby
class LessonsController < InertiaController
  allow_unauthenticated_access only: %i[index]  # index is public, rest require auth

  def index
    course = Course.with_lessons.find(params[:course_id])

    render inertia: {
      course: course.as_json(only: %i[id title])
                    .merge(can_edit: Current.user&.id == course.instructor_id),
      lessons: course.lessons.map { |l| serialize_lesson(l) }
    }
  end

  def create
    course = Current.user.courses.find(params[:course_id])  # 404 if not owner
    # ...
  end

  def destroy
    lesson = Lesson.where(course: Current.user.courses).find(params[:id])
    # ...
  end
end
```

### lessons/index.tsx

```tsx
import { Link, setLayoutProps } from "@inertiajs/react"

interface Props {
  course: Pick<Course, 'id' | 'title' | 'can_edit'>
  lessons: Lesson[]
}

export default function LessonsIndex({ course, lessons }: Props) {
  setLayoutProps({ title: `Lessons — ${course.title}` })

  return (
    <>
      {/* No more <Head> — layout handles the title */}

      {course.can_edit && (
        <Button onClick={() => setOpen(true)}>New Lesson</Button>
      )}
    </>
  )
}
```

---

## Gotchas

### Never rely on client-side hiding for security

Passing `can_edit: false` and hiding a button is UX, not a security control. A user can POST to the endpoint directly. Always enforce on the server. Scope queries to `Current.user`. Check roles in `before_action`.

### Session expiry and 401/403 responses

When a session expires mid-session, Inertia gets an unexpected HTML response (the login redirect) and shows a modal. Better: intercept it globally and redirect to login:

```tsx
router.on("httpException", ({ detail: { response } }) => {
  if (response.status === 401) {
    router.visit("/login")
  }
})
```

### CSRF token goes stale after login/logout

Rails regenerates the session on login and logout. If Inertia holds the old CSRF token, subsequent requests will fail with a 422. Ensure logout uses `inertia_location` (full browser redirect) or `router.clearHistory()` + a visit that picks up fresh tokens. The workshop app handles this with `router.clearHistory()` on the logout link.

### `encryptHistory` and the back button

Inertia v3 can encrypt history state so sensitive props aren't visible in `history.state` after the user navigates away:

```ruby
# config/initializers/inertia_rails.rb
config.encrypt_history = true
```

This helps with stale data on back/forward navigation. Props are re-fetched from the server rather than restored from encrypted history state. However, `encryptHistory` does **not** prevent the browser's bfcache from showing the page briefly on back navigation. To fully prevent this, also set `Cache-Control: no-store` on sensitive responses.
