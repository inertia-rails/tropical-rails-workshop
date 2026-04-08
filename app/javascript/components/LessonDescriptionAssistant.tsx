import { useHttp } from "@inertiajs/react"
import { Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useStreamedText } from "@/hooks/use-streamed-text"
import * as r from "@/routes"

interface Props {
  onUseDescription: (text: string) => void
}

export function LessonDescriptionAssistant({ onUseDescription }: Props) {
  const stream = useStreamedText("LessonAssistantChannel")
  const http = useHttp({ stream_id: stream.id, topic: "" })

  const canGenerate = http.data.topic.trim().length > 0 && !stream.streaming

  const generate = () => {
    if (!canGenerate) return

    stream.start()
    void http.submit(r.lessonDescriptions.create(), {
      onError: () => stream.fail("Failed to start generation."),
    })
  }

  return (
    <div className="border-border bg-muted/30 space-y-3 rounded-lg border p-4">
      <div className="flex items-center gap-2">
        <Sparkles className="text-primary size-4" />
        <h3 className="text-sm font-semibold">AI description assistant</h3>
      </div>

      <div className="flex gap-2">
        <Input
          value={http.data.topic}
          onChange={(e) => http.setData("topic", e.target.value)}
          placeholder="e.g. fingerstyle blues turnaround in E"
          disabled={stream.streaming}
          className="flex-1"
        />
        <Button
          type="button"
          onClick={generate}
          disabled={!canGenerate}
          className="cursor-pointer"
        >
          {stream.streaming ? "Generating…" : "Generate"}
        </Button>
      </div>

      {(stream.draft || stream.streaming) && (
        <div className="space-y-2">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {stream.draft}
            {stream.streaming && <span className="animate-pulse">▍</span>}
          </p>
          {stream.draft && !stream.streaming && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => onUseDescription(stream.draft)}
              className="cursor-pointer"
            >
              Use this description
            </Button>
          )}
        </div>
      )}

      {stream.error && (
        <p className="text-destructive text-xs">{stream.error}</p>
      )}
    </div>
  )
}
