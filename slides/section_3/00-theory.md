# Section 3: Forms That Work

Inertia uses tried and true HTTP patterns:

* Segmenting apps by pages
* Using POST/PATCH/DELETE requests for mutations
* Redirects to update application states.
* The server as the source of truth for application state.

Forms are another example of this. Inertia has very clean affordances for working with forms for CRUD actions.

## Two ways to handle forms

### The Inertia.js `<Form>` Component: declarative, DOM-driven

```tsx
<Form action={r.courses.create()} resetOnSuccess>
  {({ errors, processing }) => (
    <>
      <input name="title" />
      <span>{errors.title}</span>
      <button disabled={processing}>Submit</button>
    </>
  )}
</Form>
```

* Reads values directly from the DOM at submit. No controlled state to manage.
* Fields just need a `name` attribute
* Render prop gives you `errors`, `processing`, `validate`, `validating`, `invalid`
* Start here. it's less code for common cases.

### `useForm` — imperative, reactive state

```tsx
const form = useForm(() => r.courses.create(), {
  title: "",
})

<input
  value={form.data.title}
  onChange={(e) => form.setData("title", e.target.value)}
/>
<span>{form.errors.title}</span>
```

* Full control: controlled inputs, reactive `form.data`, explicit `form.submit()`
* Use when you need to transform data before submitting, derive values from other fields, or integrate with third-party components that don't expose a `name` attribute. Multi-step flows also benefit from the additional control of `useForm`.

**Rule of thumb:** start with `<Form>`, graduate to `useForm` when you need more control.

---

## Validation error flow

1. Rails: `course.errors.to_hash(true)` → `{ title: ["can't be blank"] }`
2. Controller: `redirect_to new_course_path, inertia: { errors: course.errors.to_hash(true) }`
3. Inertia: merges errors into page props
4. Component: reads `errors.title` from form state (or `usePage().props` with `router.post`)

**Heads up:** Rails errors are arrays, Inertia expects strings. Either call `.to_sentence` in Ruby before passing, or handle it in the component. The workshop app passes arrays and the `FormField` component handles it.

---

## Typelizer routes

Instead of building URL strings by hand:

```tsx
// Before
router.post(`/courses`, ...)

// After
import * as r from "@/routes"
router.post(r.courses.create(), ...)
```

Typelizer generates typed route helpers from your Rails routes.

---

## Precognition: real-time validation

Add one line to the controller:

```ruby
def create
  course = Course.new(**course_params)
  precognition!(course)  # ← handles preflight validation requests
  # ...
end
```

Then validate individual fields from the client on blur:

```tsx
<input
  name="title"
  onBlur={() => validate("title")}
/>
{validating && <span>Checking…</span>}
```

Inertia sends a lightweight preflight request — Rails validates and responds without saving.
