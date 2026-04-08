import { useState } from "react"

import { useCableSubscription } from "@/hooks/use-cable-subscription"

interface StreamPayload {
  delta?: string
  done?: boolean
  error?: string
}

export function useStreamedText(channelName: string) {
  const [id] = useState(() => crypto.randomUUID())
  const [draft, setDraft] = useState("")
  const [streaming, setStreaming] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useCableSubscription<StreamPayload>(
    { channel: channelName, stream_id: id },
    (data) => {
      if (data.error) {
        setError(data.error)
        setStreaming(false)
        return
      }
      if (data.delta) {
        setDraft((prev) => prev + data.delta)
      }
      if (data.done) {
        setStreaming(false)
      }
    },
  )

  const start = () => {
    setDraft("")
    setError(null)
    setStreaming(true)
  }

  const fail = (message: string) => {
    setError(message)
    setStreaming(false)
  }

  return { id, draft, streaming, error, start, fail }
}
