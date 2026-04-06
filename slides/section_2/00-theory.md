# Section 2: CRUD in Action

## The Inertia request cycle

* Controller action fetches data → `render inertia: { key: value }`
* Inertia serializes props as JSON and passes them to the React component
* Props are just data — plain hashes, not ActiveRecord objects

## PRG: Post → Redirect → Get

After a mutation, **always** `redirect_to`. Never `render inertia:` after a write.

This is a big difference between an Inertia application and a React + JSON API approach. It may be confusing if you come from a React background. Controllers will look very familiar if you are used to Rails patterns!

* POST form → controller saves → `redirect_to` → browser GETs new page
* Prevents duplicate submissions on refresh
* Inertia follows the same rule — the Inertia middleware auto-converts PUT/PATCH/DELETE redirects to 303 so the browser issues a GET

## Passing errors on redirect

Because you redirect instead of re-rendering, errors need to survive the round trip.

Pass them via the `inertia:` option on `redirect_to`:

```ruby
redirect_to new_course_path, inertia: { errors: course.errors.to_hash(true) }
```

On the next GET, the component reads them from `usePage().props.errors`.

## `redirect_to` vs `inertia_location`

* `redirect_to` — for internal Rails routes (standard)
* `inertia_location` — for external URLs (Stripe checkout, OAuth providers) where you need a full browser redirect, not an Inertia visit
