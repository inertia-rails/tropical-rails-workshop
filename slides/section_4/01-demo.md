# Section 4: Auth, Authorization & Shared Data

## Demo: `inertia_share` in InertiaController

```ruby
# app/controllers/inertia_controller.rb
class InertiaController < ApplicationController
  inertia_share(
    auth: -> { { user: Current.user&.as_json(only: %i[id name email role]) } }
  )
end
```

Every Inertia response now includes `auth.user` in its props. Open the Inertia DevTools on any page, or inspect the payload of an Inertia response, and it's there.

---

## Demo: AppLayout reads shared data

```tsx
// app/javascript/layouts/app-layout.tsx
export function AppLayout({ title, children }) {
  const { auth } = usePage().props

  return (
    <div>
      <Head title={title ? `${title} — Bossanertia` : "Bossanertia — Music School"} />
      <header>
        {auth.user ? (
          <>
            <UserAvatar name={auth.user.name} />
            <Link href={r.sessions.destroy()} onBefore={() => router.clearHistory()}>
              Log out
            </Link>
          </>
        ) : (
          <>
            <Link href={r.sessions.new()}>Log in</Link>
            <Link href={r.registrations.new()}>Sign up</Link>
          </>
        )}
      </header>
      <main>{children}</main>
    </div>
  )
}
```

`router.clearHistory()` on logout wipes the Inertia history state so the back button can't navigate to a page that was rendered for the previous user.

---

## Demo: layout selector in createInertiaApp

```tsx
// app/javascript/entrypoints/inertia.tsx
const AUTH_PAGES = ["sessions/", "registrations/", "passwords/"]

void createInertiaApp({
  layout: (page) =>
    AUTH_PAGES.some((p) => page.startsWith(p)) ? AuthLayout : AppLayout,
})
```

Auth pages (login, register, password reset) get a minimal centered layout. Everything else gets the full app chrome. Pages don't need to import or wrap themselves in a layout component at all.

---

## Demo: authorization in CoursesController

```ruby
class CoursesController < InertiaController
  allow_unauthenticated_access only: %i[index show]
  before_action :require_instructor, only: %i[new create]

  def index
    render inertia: {
      courses: courses.map { |c| serialize_course(c) },
      can_create: Current.user&.instructor?
    }
  end

  def edit
    course = Current.user.courses.find(params[:id])  # 404 if not owner
    # ...
  end

  private

  def serialize_course(course, ...)
    # ...
    json["can_edit"] = Current.user&.id == course.instructor_id
  end

  def require_instructor
    return if Current.user&.instructor?
    redirect_to courses_path, alert: "Only instructors can perform this action."
  end
end
```

Mutations are scoped to `Current.user.courses` — attempting to edit another user's course raises `RecordNotFound`.

---

## Demo: `can_*` props gate the UI

```tsx
// courses/index.tsx — static layout props
CoursesIndex.layout = { title: "Courses" }

export default function CoursesIndex({ courses, can_create }) {
  return (
    <>
      {can_create && (
        <Button asChild>
          <Link href={r.courses.new()}>New Course</Link>
        </Button>
      )}
    </>
  )
}
```

```tsx
// courses/show.tsx — dynamic layout props
export default function CoursesShow({ course }) {
  setLayoutProps({ title: course.title })

  return (
    <>
      {course.can_edit && (
        <Link href={r.courses.edit(course.id)}>Edit</Link>
      )}
    </>
  )
}
```
