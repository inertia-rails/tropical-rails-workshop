# Section 2: CRUD in Action

## Solution

### Controller

Implement `#create` following the same PRG pattern as `CoursesController`:

```ruby
def create
  course = Course.find(params[:course_id])
  lesson = course.lessons.new(lesson_params)

  if lesson.save
    redirect_to course_lessons_path(course), notice: "Lesson created."
  else
    redirect_to course_lessons_path(course), inertia: { errors: lesson.errors.to_hash(true) }
  end
end
```

### Component

Import `router` and `usePage`, replace the alert, wire errors to fields:

```javascript
const { errors } = usePage().props

function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
  e.preventDefault()
  router.post(
    `/courses/${course.id}/lessons`,
    new FormData(e.currentTarget),
    {
      preserveScroll: false,
      onSuccess: () => setOpen(false),
    },
  )
}
```

```javascript
<FormField label="Title" error={errors.title}>
  <Input name="title" placeholder="Lesson title" />
</FormField>
```

## Gotchas

### PUT/PATCH/DELETE redirects are automatically 303

Inertia's middleware converts redirects after non-GET requests to `303 See Other` so the browser follows with a GET. You don't need to pass `status: :see_other` manually, but you may see it in the network tab and wonder why.

### `inertia_location` for external redirects

If you need to send the user somewhere outside the Rails app (Stripe, OAuth), `redirect_to` won't work correctly. Inertia will intercept it. Use `inertia_location(url)` instead to force a full browser redirect.
