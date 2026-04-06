import { Link } from "@inertiajs/react"

import CourseCard from "@/components/CourseCard"
import { Button } from "@/components/ui/button"
import * as r from "@/routes"
import type { Course } from "@/types"

interface CoursesIndexProps {
  courses: Course[]
  can_create: boolean
}

const CoursesIndex = ({ courses, can_create }: CoursesIndexProps) => {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-10 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">All Courses</h1>
            <p className="text-muted-foreground text-lg">
              Browse our full catalog across guitar, singing, and dance.
            </p>
          </div>
          {can_create && (
            <Button asChild className="cursor-pointer">
              <Link href={r.courses.new()}>New Course</Link>
            </Button>
          )}
        </div>

        {courses.length === 0 ? (
          <div className="text-muted-foreground py-24 text-center text-sm">
            No courses found.{" "}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              return <CourseCard course={course} key={course.id} />
            })}
          </div>
        )}
      </section>
    </>
  )
}

CoursesIndex.layout = { title: "Courses" }

export default CoursesIndex
