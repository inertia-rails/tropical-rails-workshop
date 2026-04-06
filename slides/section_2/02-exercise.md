# Section 2: CRUD in Action

## Goal: Implement lesson creation

The `LessonsController#create` action is stubbed out. The lessons index page has a "New Lesson" dialog that currently just shows an alert.

Wire them both up.

### Controller starting point

```ruby
def create
  # course = Course.find(params[:course_id])
  # lesson = course.lessons.new(lesson_params)
  # if lesson.save ...
end
```

### Component starting point

```javascript
export default function LessonsIndex({ course, lessons }: Props) {
  const [open, setOpen] = useState(false)

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    window.alert("TODO: wire up form submission with router.post()")
  }

  ...
}
```

## Tasks

* Implement `LessonsController#create` — follow the same PRG pattern as `CoursesController#create`
  * On success: redirect to `course_lessons_path` with a notice
  * On failure: redirect back with `inertia: { errors: lesson.errors.to_hash(true) }`
* In `lessons/index.tsx`, replace the `window.alert` with a `router.post()` call
* Pass the `errors` from `usePage().props` down to each `FormField`
* Confirm the modal closes after a successful submission

## Stretch goals

* What happens if the course isn't found? Add a `rescue_from ActiveRecord::RecordNotFound` to handle it gracefully
* Try removing `onSuccess: () => setOpen(false)` — what happens on a successful submit? What about `preserveScroll`?

## Resources

* [Inertia Rails docs: Responses](https://inertia-rails.dev/guide/responses)
* [Inertia Rails docs: Redirects](https://inertia-rails.dev/guide/redirects)
* [Inertia Rails docs: router.post()](https://inertiajs.com/manual-visits)
* [Inertia Rails docs: usePage()](https://inertia-rails.dev/guide/shared-data#accessing-shared-data)
    * `usePage` is super useful to avoid prop drilling!
