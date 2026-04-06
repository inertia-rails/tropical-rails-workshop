import { Link, setLayoutProps } from "@inertiajs/react"
import { useState } from "react"

import { LessonCard } from "@/components/LessonCard"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import * as r from "@/routes"
import type { Course, Lesson } from "@/types"

import { LessonFormComponent as LessonForm } from "./components/LessonFormComponent"
// import { LessonUseForm as LessonForm } from "./components/LessonUseForm"

interface Props {
  course: Pick<Course, 'id' | 'title' | 'can_edit'>
  lessons: Lesson[]
}

export default function LessonsIndex({ course, lessons }: Props) {
  setLayoutProps({ title: `Lessons — ${course.title}` })
  const [open, setOpen] = useState(false)

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-10 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <Link
              href={r.courses.show(course.id)}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              ← {course.title}
            </Link>
            <h1 className="text-4xl font-bold tracking-tight">Lessons</h1>
          </div>
          {course.can_edit && (
            <Button onClick={() => setOpen(true)} className="cursor-pointer">
              New Lesson
            </Button>
          )}
        </div>

        {lessons.length === 0 ? (
          <div className="text-muted-foreground py-24 text-center text-sm">
            No lessons yet.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        )}
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Lesson</DialogTitle>
          </DialogHeader>
          <LessonForm courseId={course.id} open={open} onOpenChange={setOpen} />
        </DialogContent>
      </Dialog>
    </>
  )
}
