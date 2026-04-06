# Section 4: Auth, Authorization & Shared Data

## Shared data with `inertia_share`

Some data needs to be available on every page: the current user, flash messages, global permissions. Instead of passing it in every `render inertia:` call, share it once:

```ruby
# app/controllers/inertia_controller.rb
inertia_share(
  auth: -> { { user: Current.user&.as_json(only: %i[id name email role]) } }
)
```

* The lambda is evaluated per request in the context of the controller instance
* Available in any component via `usePage().props.auth`
* Inertia Rails scopes shared data to _controllers_. Individual controllers can set shared data across actions.

---

## Persistent layouts

Without persistent layouts, the entire page re-mounts on every navigation including the navbar, sidebar, and any state they hold. Inertia's persistent layouts solve this:

```tsx
// inertia.tsx
void createInertiaApp({
  layout: (page) =>
    AUTH_PAGES.some((p) => page.startsWith(p)) ? AuthLayout : AppLayout,
})
```

The layout component is mounted once and stays alive across navigations. Only the page component swaps out.

---

## Passing data up to the layout: `setLayoutProps`

In a persistent layout, the layout renders *outside* the page component. So how does a page set the document title?

Inertia v3 introduces layout props which allow pages to push data up to their layout:

```tsx
// Dynamic title (when the value comes from props)
export default function CoursesShow({ course }) {
  setLayoutProps({ title: course.title })
  // ...
}

// Static title (declared as a static property)
CoursesIndex.layout = { title: "Courses" }
```

The layout reads them as regular props:

```tsx
export function AppLayout({ title, children }) {
  return (
    <>
      <Head title={title ? `${title} — Bossanertia` : "Bossanertia"} />
      {children}
    </>
  )
}
```

---

## Authorization: always server-side

The client can't be trusted. Hiding a button is UX, not security. The pattern:

1. Scope mutations to the current user on the server
2. Pass `can_*` booleans as props for the UI only
3. Never rely on what the client sends

```ruby
# Scope to owner
course = Current.user.courses.find(params[:id])

# Pass permission as a prop
json["can_edit"] = Current.user&.id == course.instructor_id
```

```tsx
// Gate the UI — but the server enforces it regardless
{can_edit && <Button>Edit</Button>}
```

This is standard advice for Ruby on Rails, but can trip us up since unlike vanilla Rails, React view templates ("pages") are executed on the client. Everything in the template is visible to the user.
