import { Head, Link, router, usePage } from "@inertiajs/react"
import { useState } from "react"

import { FormField } from "@/components/FormField"
import { ImageField } from "@/components/ImageField"
import { LessonCard } from "@/components/LessonCard"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { AppLayout } from "@/layouts/app-layout"
import type { Lesson } from "@/types"

interface Props {
  course: { id: number; title: string }
  lessons: Lesson[]
}

export default function LessonsIndex({ course, lessons }: Props) {
  const { errors } = usePage().props
  const [open, setOpen] = useState(false)

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    router.post(
      `/courses/${course.id}/lessons`,
      new FormData(e.currentTarget),
      {
        preserveScroll: false,
        onSuccess: () => setOpen(false),
      },
    )
  }

  return (
    <AppLayout>
      <Head title={`Lessons — ${course.title} — Bossanertia`} />
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-10 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <Link
              href={`/courses/${course.id}`}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              ← {course.title}
            </Link>
            <h1 className="text-4xl font-bold tracking-tight">Lessons</h1>
          </div>
          <Button onClick={() => setOpen(true)} className="cursor-pointer">
            New Lesson
          </Button>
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
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField label="Title" error={errors.title}>
              <Input name="title" placeholder="Lesson title" />
            </FormField>

            <FormField label="Description" error={errors.description}>
              <Textarea name="description" placeholder="Description" rows={3} />
            </FormField>

            <ImageField name="cover_image" error={errors.cover_image} />

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Scheduled at" error={errors.scheduled_at}>
                <Input name="scheduled_at" type="datetime-local" />
              </FormField>
              <FormField label="Duration (min)" error={errors.duration_minutes}>
                <Input
                  name="duration_minutes"
                  type="number"
                  min="1"
                  placeholder="45"
                />
              </FormField>
            </div>

            <DialogFooter>
              <Button type="submit" className="cursor-pointer">
                Create Lesson
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}
