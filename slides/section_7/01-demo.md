# Section 7: Real-time with Inertia

## Demo: infrastructure gotcha: lazy ActionCable consumer

ActionCable touches `window`, which doesn't exist in an SSR context. The consumer is lazily imported so it's never evaluated until a React effect runs on the client:

```ts
// app/javascript/lib/cable.ts
let consumer: Promise<Consumer> | null = null

export function getConsumer(): Promise<Consumer> {
  consumer ??= import("@rails/actioncable")
    .then((m) => m.createConsumer())
    .catch((err) => { consumer = null; throw err })
  return consumer
}
```

`useCableSubscription` wraps this — it manages subscribe/unsubscribe in a `useEffect` and exposes a `connected` flag:

```ts
// app/javascript/hooks/use-cable-subscription.ts
export function useCableSubscription(channel, onReceived) {
  const [connected, setConnected] = useState(false)
  const handlerRef = useRef(onReceived)
  handlerRef.current = onReceived  // always current, never triggers resubscribe

  useEffect(() => {
    void getConsumer().then((cable) => {
      sub = cable.subscriptions.create(channel, {
        connected()          { setConnected(true) },
        disconnected()       { setConnected(false) },
        received(data)       { handlerRef.current(data) },
      })
    })
    return () => sub?.unsubscribe()
  }, [JSON.stringify(channel)])  // only resubscribe if channel params change

  return { connected }
}
```

Besides the SSR gotcha, this setup has nothing to do with Inertia. It's a setup that would work for any React + ActionCable setup.

---

## Demo: streaming description assistant with detached React state

The lesson form includes an AI description assistant. A teacher types a topic, hits Generate, and watches the description stream in token by token.

```ts
// app/javascript/hooks/use-streamed-text.ts
export function useStreamedText(channelName: string) {
  const [id] = useState(() => crypto.randomUUID())
  const [draft, setDraft] = useState("")
  const [streaming, setStreaming] = useState(false)

  useCableSubscription({ channel: channelName, stream_id: id }, (data) => {
    if (data.delta) setDraft((prev) => prev + data.delta)
    if (data.done)  setStreaming(false)
  })

  return { id, draft, streaming, start, fail }
}
```

The component:
1. Calls `useStreamedText` to get a unique `stream_id` and the accumulating `draft`
2. POSTs `{ stream_id, topic }` to `lesson_descriptions#create` via `useHttp`
3. The server enqueues `LessonDescriptionJob`, which streams tokens back via ActionCable

```tsx
// LessonDescriptionAssistant.tsx (simplified)
const stream = useStreamedText("LessonAssistantChannel")
const http = useHttp({ stream_id: stream.id, topic: "" })

// POST kicks off the job; tokens arrive via the cable subscription
void http.submit(r.lessonDescriptions.create(), {
  onError: () => stream.fail("Failed to start generation."),
})
```

**Inertia is not involved at all.** The generated text lives in `draft` state, is never persisted by this interaction, and disappears if the user navigates away. That's a reasonable design because it's ephemeral.

---

## Demo: course chat with a WebSocket signal → partial reload

The course show page includes a chat panel. Messages are an `InertiaRails.merge` prop — the controller supports delta-loading messages newer than a given `since_id`:

```ruby
# courses_controller.rb — show
messages: InertiaRails.merge(match_on: "id", prepend: true) {
  scope = course.messages.includes(:user)
  scope = scope.where("id > ?", params[:since_id]) if params[:since_id].present?
  scope.order(id: :desc).limit(50).as_json(...)
}
```

When the server broadcasts a new message, the client fires a partial reload — fetching only messages newer than the newest one it has:

```tsx
// CourseChat.tsx — starting point
const sinceId = messages[0]?.id  // messages in desc order, newest first

const { connected } = useCableSubscription(
  { channel: "MessagesChannel", course_id: courseId },
  () => {
    router.reload({
      only: ["messages"],
      data: sinceId != null ? { since_id: sinceId } : {},
      preserveUrl: true,
    })
  },
)
```

Open a second browser tab. Send a message. Watch the reload fire in the network tab and the message appear.

The model broadcasts an empty signal that just the client to fetch new data:

```ruby
# message.rb
after_create_commit do
  ActionCable.server.broadcast(MessagesChannel.stream_name(course_id), {})
end
```
