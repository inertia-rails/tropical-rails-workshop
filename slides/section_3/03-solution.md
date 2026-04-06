# Section 3: Forms That Work

## Solution: `<Form>` component

```tsx
// app/javascript/pages/lessons/components/LessonFormComponent.tsx

<Form
  action={r.lessons.create(courseId)}
  resetOnSuccess
  validationTimeout={500}
  options={{ preserveState: true }}
  onSuccess={() => onOpenChange(false)}
>
  {({ errors, processing, validate, invalid, validating }) => (
    <>
      <FormField
        label="Title"
        error={invalid("title") ? errors.title : undefined}
      >
        <Input name="title" onBlur={() => validate("title")} />
        {validating && <p className="text-xs">Checking…</p>}
      </FormField>

      {/* remaining fields follow the same pattern */}

      <Button type="submit" disabled={processing}>
        {processing ? "Creating…" : "Create Lesson"}
      </Button>
    </>
  )}
</Form>
```

## Solution: `useForm` hook

```tsx
// app/javascript/pages/lessons/components/LessonUseForm.tsx

const form = useForm(() => r.lessons.create(courseId), {
  title: "",
  description: "",
  cover_image: null as File | null,
  scheduled_at: "",
  duration_minutes: "",
})

function handleSubmit(e: React.FormEvent) {
  e.preventDefault()
  form.submit({
    preserveState: true,
    onSuccess: () => {
      form.reset()
      onOpenChange(false)
    },
  })
}

// Controlled input:
<Input
  value={form.data.title}
  onChange={(e) => form.setData("title", e.target.value)}
  onBlur={() => form.validate("title")}
/>
```

## Solution: precognition

Controller — one line before the save:

```ruby
def create
  course = Course.find(params[:course_id])
  lesson = course.lessons.new(lesson_params)
  precognition!(lesson)
  if lesson.save
    # ...
```

---

## Gotchas

### `setData` is async

Don't call `form.submit()` immediately after `form.setData()`. The state update hasn't flushed yet. Use the `<Form>` component to avoid this entirely, or pass the data you need directly to `form.submit({ data: ... })`.

### Consecutive `setData` calls

```tsx
// Only the last one wins — both won't be set:
form.setData("field1", "a")
form.setData("field2", "b")

// Fix: use the functional updater
form.setData((prev) => ({ ...prev, field1: "a", field2: "b" }))
```

### `processing` stays `true` until `onFinish`

In Inertia v3, `processing` doesn't reset on success or error. It stays `true` until the visit fully completes (the `onFinish` callback fires). This is usually what you want, but if you're doing something in `onSuccess` that depends on `processing` being `false`, add it to `onFinish` instead.

### `preserveState: true` keeps the modal open on error

Without it, Inertia resets the component state on navigation — which closes the modal. Always pass `preserveState: true` (or `options={{ preserveState: true }}` on `<Form>`) when you want the modal to stay open after a failed submission.

### Precognition

Precognition will execute all of the controller code before `precognition!(thing)` is called. Be careful about code with side effects, such as something in a `before_action`. Inertia Rails has a configuration option `precognition_prevent_writes`. If set to `true`, Rails will raise an error on any ActiveRecord writes during a precognition request. (It will not prevent write that occur outside of ActiveRecord).
