import { Link } from "@inertiajs/react"
import { Clock } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import * as r from "@/routes"
import type { Lesson } from "@/types"

export function LessonCard({ lesson }: { lesson: Lesson }) {
  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      {lesson.cover_image_url && (
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={lesson.cover_image_url}
            alt={lesson.title}
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <CardContent className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="bg-primary/10 text-primary inline-flex size-7 items-center justify-center rounded-full text-xs font-semibold">
            {lesson.position ?? "—"}
          </div>
          {lesson.duration_minutes && (
            <span className="text-muted-foreground flex items-center gap-1 text-xs">
              <Clock className="size-3" />
              {lesson.duration_minutes} min
            </span>
          )}
        </div>

        <div className="flex-1 space-y-1">
          <h3 className="leading-snug font-semibold">{lesson.title}</h3>
          {lesson.description && (
            <p className="text-muted-foreground text-sm leading-relaxed">
              {lesson.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          {lesson.scheduled_at && (
            <p className="text-muted-foreground text-xs">
              {new Date(lesson.scheduled_at).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
          )}
          <Link
            method="delete"
            href={r.lessons.destroy({
              courseId: lesson.course_id,
              id: lesson.id,
            })}
            as="button"
            onClick={(e) => {
              if (!window.confirm("Delete this lesson?")) e.preventDefault()
            }}
            className="text-muted-foreground hover:text-destructive ml-auto cursor-pointer text-xs transition-colors"
            preserveScroll
          >
            Delete
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
