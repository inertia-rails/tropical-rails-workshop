# Section 7: Real-time with Inertia

## Goal: Send messages over the WebSocket, sync with Inertia prop state

The current implementation broadcasts an empty signal and the client reloads from the server. Change it so the broadcast carries the full message payload and the client updates its prop state directly — no reload needed.

### Current flow

```
User sends message
  → POST to MessagesController
  → Message saved
  → ActionCable broadcasts {} (empty)
  → All subscribers fire router.reload({ only: ["messages"] })
  → Server re-fetches messages
  → Props update
```

### Target flow

```
User sends message
  → POST to MessagesController
  → Message saved
  → ActionCable broadcasts { message: { id, body, created_at, user: { ... } } }
  → All subscribers call router.prependToProp("messages", message)
  → Props update instantly, no server round-trip
```

## Tasks

* **Model** — change `after_create_commit` to broadcast the message payload instead of `{}`:
  ```ruby
  ActionCable.server.broadcast(
    MessagesChannel.stream_name(course_id),
    # TODO: Send the message as part of the broadcast
  )
  ```

* **Controller** — simplify the `messages` prop back to a plain lambda (no more `InertiaRails.merge`, no more `since_id` delta logic):
  ```ruby
  messages: -> {
    # TODO: serialize messages without merge props
  }
  ```

* **Component** — change `useCableSubscription` to receive typed `{ message }` data and call `router.prependToProp`:
  ```tsx
  const { connected } = useCableSubscription<{ message: Message }>(
    { channel: "MessagesChannel", course_id: courseId },
    ({ message }) => {
      // TODO: handle the message using a client side visit
    },
  )
  ```
  Remove the `sinceId` logic as well since it's no longer needed.

## Stretch goals

* Add a typing indicator: broadcast a separate `{ typing: true }` event when a user starts typing. Display it in the UI without persisting anything to the server.
* Add a `favorites_count` that updates in real-time when any user favorites a course.

## Resources

* [Inertia Rails docs: Client Side Visits](https://inertia-rails.dev/guide/manual-visits#client-side-visits)
* [Rails guides: ActionCable](https://guides.rubyonrails.org/action_cable_overview.html)
