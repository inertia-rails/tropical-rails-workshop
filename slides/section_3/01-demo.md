# Section 3: Forms That Work

## Demo: `<Form>` component — CourseFormComponent

The course form is pre-built as a reference. It handles both create and edit in one component:

```tsx
// app/javascript/pages/courses/components/CourseFormComponent.tsx

export function CourseFormComponent({ course, instructors }: Props) {
  const isEdit = !!course

  return (
    <Form
      action={isEdit ? r.courses.update(course.id) : r.courses.create()}
      resetOnSuccess={!isEdit}
      validationTimeout={500}
      options={{ preserveState: true }}
    >
      {({ errors, processing, validate, invalid, validating }) => (
        <>
          <FormField
            label="Title"
            error={invalid("title") ? errors.title : undefined}
          >
            <Input
              name="title"
              defaultValue={course?.title}
              onBlur={() => validate("title")}
            />
            {validating && <p className="text-xs">Checking…</p>}
          </FormField>

          {/* ... other fields ... */}

          <Button type="submit" disabled={processing}>
            {processing
              ? isEdit ? "Saving..." : "Creating..."
              : isEdit ? "Save Changes" : "Create Course"}
          </Button>
        </>
      )}
    </Form>
  )
}
```

Points to highlight:
* One component, two actions — `r.courses.create()` vs `r.courses.update(course.id)`
* Uncontrolled inputs — use `defaultValue` for edit, no `value`/`onChange` needed
* `invalid("title")` — only shows the error after that field has been validated, not on initial load
* `options={{ preserveState: true }}` — keeps the page state (open panels, scroll) when validation fails

---

## Demo: `useForm` hook — CourseUseForm

The same form built with `useForm`:

```tsx
// app/javascript/pages/courses/components/CourseUseForm.tsx

const form = useForm<CourseForm>(route, {
  title: course?.title ?? "",
  description: course?.description ?? "",
  instructor_id: course?.instructor.id ?? instructors[0]?.id ?? null,
  category: course?.category ?? "guitar",
  level: course?.level ?? "beginner",
  cover_image: null,
})
```

Controlled inputs — every field needs `value` and `onChange`:

```tsx
<Input
  value={form.data.title}
  onChange={(e) => form.setData("title", e.target.value)}
  onBlur={() => form.validate("title")}
/>
```

Compare the two files side by side. `<Form>` is shorter. `useForm` is more explicit. The parent pages (`new.tsx`, `edit.tsx`) are identical either way — they just swap the import.

---

## Demo: precognition in the controller

Both `create` and `update` already have precognition enabled:

```ruby
# courses_controller.rb

def create
  course = Course.new(**course_params)
  precognition!(course)      # handles preflight requests, then continues
  if course.save
    ...

def update
  course = Course.find(params[:id])
  course.assign_attributes(course_params)
  precognition!(course)      # validate assigned attrs without saving
  if course.save
    ...
```

Blur a field in the form — watch the network tab. A POST fires with a `Precognition: true` header. Rails validates and responds without saving. The client shows inline errors immediately.

Precognition requests:

![](./precognition-1.png)

Precognition headers:

![](./precognition-2.png)

---

## Demo: `new.tsx` and `edit.tsx` are thin

Because the form handles its own create/edit logic, the page components are just prop-passers:

```tsx
// courses/new.tsx
export default function CoursesNew({ instructors }: Props) {
  return (
    <AppLayout>
      <CourseFormComponent instructors={instructors} />
    </AppLayout>
  )
}

// courses/edit.tsx
export default function CoursesEdit({ course, instructors }: Props) {
  return (
    <AppLayout>
      <CourseFormComponent course={course} instructors={instructors} />
    </AppLayout>
  )
}
```
