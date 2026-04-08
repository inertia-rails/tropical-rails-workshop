import type { ChannelNameWithParams, Subscription } from "@rails/actioncable"
import { useEffect, useRef, useState } from "react"

import { getConsumer } from "@/lib/cable"

export function useCableSubscription<T = unknown>(
  channel: ChannelNameWithParams,
  onReceived: (data: T) => void,
) {
  const [connected, setConnected] = useState(false)

  // Ref so callback identity changes don't resubscribe.
  const handlerRef = useRef(onReceived)
  handlerRef.current = onReceived

  const channelKey = JSON.stringify(channel)

  useEffect(() => {
    let cancelled = false
    let sub: Subscription | null = null

    void getConsumer().then((cable) => {
      if (cancelled) return

      sub = cable.subscriptions.create(channel, {
        connected() {
          if (!cancelled) setConnected(true)
        },
        disconnected() {
          if (!cancelled) setConnected(false)
        },
        received(data: unknown) {
          if (!cancelled) handlerRef.current(data as T)
        },
      })
    })

    return () => {
      cancelled = true
      sub?.unsubscribe()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [channelKey])

  return { connected }
}
