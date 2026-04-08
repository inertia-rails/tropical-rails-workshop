import { router, useHttp } from "@inertiajs/react"
import { Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useCableSubscription } from "@/hooks/use-cable-subscription"
import * as r from "@/routes"
import type { Message } from "@/types"

interface Props {
  courseId: number
  messages: Message[]
}

export function CourseChat({ courseId, messages }: Props) {
  const http = useHttp({ body: "" })

  // Delta-load only messages newer than the newest one we have.
  // Messages arrive in desc order (newest first), so that's messages[0].
  const sinceId = messages[0]?.id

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

  const submit = (e: React.SubmitEvent) => {
    e.preventDefault()
    if (!http.data.body.trim() || http.processing) return

    void http.submit(r.courseMessages({ courseId }), {
      onSuccess: () => http.setData("body", ""),
    })
  }

  return (
    <div className="border-border rounded-xl border">
      <div className="border-border flex items-center justify-between border-b px-4 py-3">
        <h3 className="text-sm font-semibold">Course Chat</h3>
        <div className="flex items-center gap-2 text-xs">
          <span
            className={`inline-block size-2 rounded-full ${
              connected ? "bg-green-500" : "bg-yellow-500"
            }`}
          />
          <span className="text-muted-foreground">
            {connected ? "Connected" : "Connecting…"}
          </span>
        </div>
      </div>

      <div className="flex h-64 flex-col-reverse gap-3 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <p className="text-muted-foreground py-8 text-center text-sm">
            No messages yet. Start the conversation!
          </p>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className="flex gap-2">
              <div className="bg-primary text-primary-foreground flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-medium">
                {msg.user.name[0]?.toUpperCase()}
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-medium">{msg.user.name}</span>
                  <span className="text-muted-foreground text-xs">
                    {new Date(msg.created_at).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <p className="text-sm">{msg.body}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={submit} className="border-border flex gap-2 border-t p-3">
        <Input
          value={http.data.body}
          onChange={(e) => http.setData("body", e.target.value)}
          placeholder="Type a message…"
          className="flex-1"
        />
        <Button
          type="submit"
          size="icon"
          disabled={http.processing || !http.data.body.trim()}
          className="shrink-0"
        >
          <Send className="size-4" />
        </Button>
      </form>
    </div>
  )
}
