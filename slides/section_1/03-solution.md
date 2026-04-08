# Section 1: Building an New Application

## Solution

### Controller

Add the key to the inertia hash

```ruby
render inertia: { instructors: @instructors }
```

### Component

Uncomment the interface and destructure from props

```tsx
interface HomeProps {
  instructors: Instructor[]
}

export default function Home({ instructors }: HomeProps) {
  ...
}
```

That’s the basic pattern!


## Gotcha: Turbo Rails

If turbo-rails is in the Gemfile, you'll need to handle the overlap carefully (both intercept navigation/forms).

Easiest path for a new app: don't include it. For existing apps: they can coexist with some configuration.

The Inertia Rails installer checks this for you!
