# Section 2: CRUD in Action

## Demo: CoursesController

Courses already have a full set of CRUD operations set up. Let's walk through the create flow.

### Passing data to the index page

```ruby
render inertia: {
  courses: courses.map { |course| serialize_course(course) }
}
```

* Explicit serialization with `as_json` — never pass raw ActiveRecord objects
* All columns get exposed if you do — a security risk and a leaky API


### Client Side Form

* A form is located in `app/javascript/pages/courses/new.tsx`.
* It's a regular HTML form with a submit handler that creates an Inertia POST request.
* Notice we use React state to track `processing`

### Create: the PRG pattern in action

```ruby
def create
  course = Course.new(**course_params)

  if course.save
    redirect_to course_path(course), notice: "Course created."
  else
    redirect_to new_course_path, inertia: { errors: course.errors.to_hash(true) }, alert: "Course not created."
  end
end
```

* Success → redirect to show page
* Failure → redirect **back** to the form, carrying errors in the Inertia flash

### Reading errors in the component

```tsx
const { errors } = usePage().props

<FormField label="Title" error={errors.title}>
  <Input name="title" />
</FormField>
```

`usePage()` gives access to shared props — including anything passed via `inertia: { ... }` on a redirect.

### PRG in the Network tab

![](./PRG-inertia.png)
