# Section 3: Forms That Work

## Goal: Port the lesson form to `<Form>` or `useForm`

The lessons index currently uses `router.post()` with a plain HTML form. Extract it into a component using Inertia's form abstractions.

### Starting point

```tsx
// lessons/index.tsx
function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
  e.preventDefault()
  router.post(r.lessons.create(course.id), new FormData(e.currentTarget), {
    preserveScroll: false,
    onSuccess: () => setOpen(false),
  })
}
```

## Tasks

* Create `app/javascript/pages/lessons/components/LessonForm.tsx`
* Choose `<Form>` or `useForm` (or try both)
* Display validation errors inline next to each field
* Disable the submit button while `processing` is true, show a "Creating…" label
* Use `r.lessons.create(courseId)` from typelizer for the action URL
* Close the dialog programatically on success
* Import and use your component in `lessons/index.tsx`

## Stretch goals

* Add `precognition!(lesson)` to `LessonsController#create` and wire up `validate("field")` on blur for at least the title field
* Build the form both ways — with `<Form>` and with `useForm` — and swap between them with a single import change

## Resources

* [Inertia docs: `<Form>` component](https://inertia-rails.dev/guide/forms#form-component)
* [Inertia docs: `useForm` hook](https://inertia-rails.dev/guide/forms#form-helper)
* [Inertia docs: Precognition](https://inertia-rails.dev/guide/forms#precognition)
* [Typelizer docs](https://github.com/skryukov/typelizer)
