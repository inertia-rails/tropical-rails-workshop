# Section 7: Real-time with Inertia

## Solution

### Model — broadcast the payload

```ruby
# app/models/message.rb
after_create_commit do
  ActionCable.server.broadcast(
    MessagesChannel.stream_name(course_id),
    { message: as_json(only: %i[id body created_at], include: { user: { only: %i[id name] } }) }
  )
end
```

### Controller — plain lambda, no delta logic

```ruby
# courses_controller.rb — show
messages: -> {
  course.messages.includes(:user).order(id: :desc).limit(50)
    .as_json(only: %i[id body created_at], include: { user: { only: %i[id name] } })
},
```

### Component — `prependToProp`, no reload

```tsx
// CourseChat.tsx
const { connected } = useCableSubscription<{ message: Message }>(
  { channel: "MessagesChannel", course_id: courseId },
  ({ message }) => {
    router.prependToProp("messages", message)
  },
)
```

The `sinceId` tracking, the `data: { since_id: ... }` param, and `InertiaRails.merge` are all gone. The logic is simpler in every layer.

---

## Wrap-up: what belongs in Inertia's page state?

Inertia can peacefully coexist with real-time updates. It just asks you to think clearly about what kind of state you're dealing with.

**Streaming description: ephemeral, detached React state**

The in-progress description is never saved to the server. It has no URL. It doesn't survive navigation. Putting it in Inertia's props would mean round-tripping data that has no server representation. React state + ActionCable is the right model — simpler and faster.

**Chat messages: persistent, belongs in page props**

Messages live in the database. They're part of the page that Rails serves. They should be in page props. When a new one arrives, you have two valid choices: reload from the server, or update the prop directly with the payload you already have. The exercise showed that if the payload is already in the event, `prependToProp` is less work for everyone — no extra query, no round-trip.

**The question to ask each time:**

> Would a fresh page load show this data? Then it probably belongs in Inertia props. If not, React state is likely the right home for it.

---

## Gotchas

### Lazy-load the ActionCable consumer

Don't import `@rails/actioncable` at the top level. It references `window`, which doesn't exist in the SSR context. The workshop uses a lazy `getConsumer()` factory (`lib/cable.ts`) that defers the import until a `useEffect` runs on the client.

### Use a ref for WebSocket callbacks

Closing over component state inside a WebSocket callback causes stale closures — the subscription captures the value at setup time. The `useCableSubscription` hook avoids this with `handlerRef.current = onReceived`, updated on every render. The `useEffect` dependency is only the channel params, not the callback.

### `preserveState` and `preserveScroll` on reloads

If you go with the reload approach, always pass `preserveState: true` and `preserveScroll: true`. Without them, Inertia resets component state on reload, closing the chat input, jumping the scroll position.
