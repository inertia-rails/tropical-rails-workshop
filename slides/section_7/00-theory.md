# Section 7: Real-time with Inertia

## Inertia doesn't have to own the whole page

Inertia manages page props and navigation via its opinionated Inertia requests. We've already seen a few examples of using state that Inertia doesn't manage. What about when it's more appropriate want to get real-time data over WebSockets or Server-Sent Events? Does this "break" Inertia? Not at all! There are clean options with integrating Websocket communication with Inertia.

---

## Option 1: Keep it in React state (detached from Inertia)

Some data is ephemeral and only meaningful for the current interaction. It never needs to be persisted, it doesn't need to survive navigation, and it doesn't belong on the server.

**Example: streaming LLM text**

A lesson description being typed out token-by-token as a user watches. The in-progress text has no server representation. It lives comfortably in a `useState` hook. ActionCable feeds tokens into it. When the user navigates away, it disappears... and that's correct behavior!

Use this pattern when:
* The data is transient and interaction-scoped
* There's nothing on the server to reload
* You want zero round-trips during the real-time update

---

## Option 2: Sync with Inertia page state

Other data *is* part of the page model. It belongs in page props, it should survive a reload, and other users can see it too. Real-time updates to this data should stay in sync with Inertia's view of the world.

**Example: chat messages**

Messages are persisted on the server. They're part of the page. When a new message arrives via WebSocket, there are two sub-options:

**a) Signal → partial reload**
The WebSocket event triggers `router.reload({ only: ["messages"] })`. The server re-fetches and the props update.

**b) Signal → client-side prop update**
The WebSocket event carries the new message payload directly. The client calls `router.prependToProp("messages", message)`. There's no server round-trip. Inertia's prop state updates immediately.

---

## The question to ask

> Does this data have a server representation that other requests might care about?

* **No** → detached React state. Don't involve Inertia.
* **Yes, and I need a full refresh** → signal → partial reload.
* **Yes, and the payload is already in the event** → signal → client-side prop update.
