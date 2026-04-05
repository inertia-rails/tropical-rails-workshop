import { Head, Link } from "@inertiajs/react"

import { Button } from "@/components/ui/button"
import { AppLayout } from "@/layouts/app-layout"
import * as r from "@/routes"
import type { Instructor } from "@/types"

import { CourseFormComponent as CourseForm } from "./components/CourseFormComponent"
// import { CourseUseForm as CourseForm } from "./components/CourseUseForm"

interface Props {
  instructors: Instructor[]
}

export default function CoursesNew({ instructors }: Props) {
  return (
    <AppLayout>
      <Head title="New Course — Bossanertia" />
      <section className="mx-auto max-w-2xl px-6 py-14">
        <Link
          href={r.courses.index()}
          className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1 text-sm transition-colors"
        >
          ← All Courses
        </Link>

        <h1 className="mt-4 mb-8 text-3xl font-bold tracking-tight">
          New Course
        </h1>

        <CourseForm instructors={instructors} />

        <div className="mt-4">
          <Button variant="outline" asChild className="cursor-pointer">
            <Link href={r.courses.index()}>Cancel</Link>
          </Button>
        </div>
      </section>
    </AppLayout>
  )
}
