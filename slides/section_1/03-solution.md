# Section 1: Building an New Application

## Solution

### Controller

Add the key to the inertia hash

![](./section1-solution-ruby.png)

### Component

Uncomment the interface and destructure from props

![](./section1-solution-ts.png)

That’s the basic pattern!


## Gotcha: Turbo Rails

If turbo-rails is in the Gemfile, you'll need to handle the overlap carefully (both intercept navigation/forms).

Easiest path for a new app: don't include it. For existing apps: they can coexist with some configuration.

The Inertia Rails installer checks this for you!
