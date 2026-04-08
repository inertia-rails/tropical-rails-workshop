import { Deferred, Link, setLayoutProps } from "@inertiajs/react"

import { CourseCategoryIcon } from "@/components/CourseCategoryIcon"
import { CourseChat } from "@/components/CourseChat"
import { CourseLevelBadge } from "@/components/CourseLevelBadge"
import { EnrolledStudentsVisible as EnrolledStudents } from "@/components/EnrolledStudentsVisible"
// import { EnrolledStudentsManual as EnrolledStudents } from "@/components/EnrolledStudentsManual"
import { LessonCard } from "@/components/LessonCard"
import { StatsSkeleton } from "@/components/Skeleton"
import type { EnrolledStudent } from "@/components/StudentGrid"
import { Button } from "@/components/ui/button"
import { capitalize } from "@/lib/utils"
import * as r from "@/routes"
import type { Course, Lesson, Message } from "@/types"

interface Stats {
  enrolled_count: number
  lessons_count: number
  favorites_count: number
}

interface CoursesShowProps {
  course: Course & { lessons: Lesson[] }
  messages: Message[]
  stats?: Stats
  enrolled_students?: EnrolledStudent[]
}

export default function CoursesShow({
  course,
  messages,
  stats,
  enrolled_students,
}: CoursesShowProps) {
  setLayoutProps({ title: course.title })

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href={r.courses.index()}
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm transition-colors"
          >
            ← All Courses
          </Link>
          {course.can_edit && (
            <div className="flex items-center gap-4">
              <Link
                href={r.courses.edit(course.id)}
                className="text-muted-foreground hover:text-foreground text-sm transition-colors"
              >
                Edit course
              </Link>
              <Link
                href={r.courses.destroy(course.id)}
                as="button"
                onClick={(e) => {
                  if (!window.confirm("Delete this course?")) e.preventDefault()
                }}
                className="text-destructive hover:text-destructive/80 cursor-pointer text-sm transition-colors"
              >
                Delete course
              </Link>
            </div>
          )}
        </div>

        <div className="mt-4 mb-12 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight">
              {course.title}
            </h1>
            <p className="text-muted-foreground text-sm">
              with {course.instructor.name}
            </p>
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 inline-flex size-10 items-center justify-center rounded-lg">
                <CourseCategoryIcon category={course.category} />
              </div>
              <span className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
                {capitalize(course.category)}
              </span>
              <CourseLevelBadge level={course.level} />
            </div>
            {course.description && (
              <p className="text-muted-foreground max-w-prose text-base leading-relaxed">
                {course.description}
              </p>
            )}
          </div>
          {course.cover_image_url && (
            <div className="shrink-0">
              <img
                src={course.cover_image_url}
                alt={course.title}
                className="h-52 w-80 rounded-xl object-cover shadow-md"
              />
            </div>
          )}
        </div>

        <div className="mb-12">
          <Deferred data="stats" fallback={<StatsSkeleton />}>
            <div className="flex gap-8">
              {[
                { label: "Enrolled", value: stats?.enrolled_count ?? 0 },
                { label: "Lessons", value: stats?.lessons_count ?? 0 },
                { label: "Favorites", value: stats?.favorites_count ?? 0 },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-2xl font-bold">{value}</p>
                  <p className="text-muted-foreground text-xs tracking-wide uppercase">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </Deferred>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">Lessons</h2>
            <Button variant="outline" asChild className="cursor-pointer">
              <Link href={r.lessons.index(course.id)}>View all</Link>
            </Button>
          </div>
          {course.lessons.length === 0 ? (
            <p className="text-muted-foreground py-12 text-center text-sm">
              No lessons yet.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {course.lessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          )}
        </div>

        <EnrolledStudents students={enrolled_students} />
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-14">
        <CourseChat courseId={course.id} messages={messages} />
      </section>
    </>
  )
}
