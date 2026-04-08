import type { Consumer } from "@rails/actioncable"

// Lazy-loaded ActionCable consumer.
//
// We dynamically import @rails/actioncable so it never runs during SSR
// (ActionCable touches `window`, which doesn't exist in the Node SSR context).
// Inertia's SSR build only executes top-level module code, so this factory
// stays safely unevaluated until a React effect calls it on the client.
let consumer: Promise<Consumer> | null = null

export function getConsumer(): Promise<Consumer> {
  consumer ??= import("@rails/actioncable")
    .then((m) => m.createConsumer())
    .catch((err) => {
      consumer = null
      throw err
    })
  return consumer
}
