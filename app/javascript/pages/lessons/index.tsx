import {
  InfiniteScroll,
  Link,
  router,
  setLayoutProps,
  useRemember,
} from "@inertiajs/react"
import { useMemo, useState } from "react"

import { LessonCard } from "@/components/LessonCard"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { debounce } from "@/lib/debounce"
import * as r from "@/routes"
import type { Course, Lesson } from "@/types"

import { LessonFormComponent as LessonForm } from "./components/LessonFormComponent"
// import { LessonUseForm as LessonForm } from "./components/LessonUseForm"

type ScheduledFilter = "upcoming" | "past" | null

interface Props {
  course: Pick<Course, "id" | "title" | "can_edit">
  lessons: Lesson[]
  filters: {
    scheduled: ScheduledFilter
    search: string | null
  }
}

export default function LessonsIndex({ course, lessons, filters }: Props) {
  setLayoutProps({ title: `Lessons — ${course.title}` })
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useRemember(
    filters.search ?? "",
    `lessons:search:${course.id}`,
  )

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        router.get(
          r.courseLessons({ courseId: course.id }).url,
          {
            scheduled: filters.scheduled ?? undefined,
            search: value || undefined,
          },
          {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            only: ["lessons", "filters"],
          },
        )
      }, 300),
    [filters.scheduled, course.id],
  )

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

        <div className="mb-10 flex flex-wrap items-center gap-2">
          <Input
            type="search"
            placeholder="Search lessons…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              debouncedSearch(e.target.value)
            }}
            className="h-8 w-48"
          />

          {(["upcoming", "past"] as const).map((scheduled) => (
            <Button
              key={scheduled}
              variant={filters.scheduled === scheduled ? "default" : "outline"}
              size="sm"
              asChild
            >
              <Link
                href={r.courseLessons(
                  { courseId: course.id },
                  { query: { scheduled, search: filters.search ?? undefined } },
                )}
              >
                <span className="capitalize">{scheduled}</span>
              </Link>
            </Button>
          ))}
          <Button
            variant={filters.scheduled === null ? "default" : "outline"}
            size="sm"
            asChild
          >
            <Link
              href={r.courseLessons(
                { courseId: course.id },
                { query: { search: filters.search ?? undefined } },
              )}
            >
              All
            </Link>
          </Button>
        </div>

        {lessons.length === 0 ? (
          <div className="text-muted-foreground py-24 text-center text-sm">
            No lessons yet.
          </div>
        ) : (
          <InfiniteScroll
            data="lessons"
            buffer={400}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            loading={
              <div className="text-muted-foreground col-span-full py-8 text-center text-sm">
                Loading more lessons…
              </div>
            }
          >
            {lessons.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </InfiniteScroll>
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
