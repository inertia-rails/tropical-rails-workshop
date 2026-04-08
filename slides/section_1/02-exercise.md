# Section 1: Building an New Application

## Goal: Wire up real instructor data to the home page.

The controller already fetches instructors but passes nothing to Inertia.

```ruby
# app/controllers/home_controller.rb
@instructors = User.instructor.as_json(only: %i[id name])
render inertia: {}
```

The component has the wiring commented out:

```tsx
// interface HomeProps { instructors: Instructor[] }
export default function Home() {
  const instructors = [] as  Instructor[] // <- hardcoded
  ...
}

```

## Tasks

* Run `bin/setup` and `bin/dev`, verify the app loads
* Pass instructors from the controller to the Inertia response
* Update the component to accept and use the prop
* Confirm instructor cards appear on the home page

## Stretch goals

* Install the [Inertia DevTools](https://github.com/skryukov/inertia-devtools) package and inspect the page object to see the props being passed.

## Resources

* [Inertia Rails docs: Responses](https://inertia-rails.dev/guide/responses)
* [Inertia Rails docs: The page object](https://inertia-rails.dev/guide/the-protocol#the-page-object)
* [Workshop repo](https://github.com/inertia-rails/tropical-rails-workshop)

