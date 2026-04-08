import { WhenVisible } from "@inertiajs/react"

import { type EnrolledStudent, StudentGrid } from "@/components/StudentGrid"

export function EnrolledStudentsVisible({
  students,
}: {
  students?: EnrolledStudent[]
}) {
  return (
    <div className="mt-16">
      <h2 className="mb-4 text-2xl font-semibold tracking-tight">
        Enrolled Students
      </h2>

      <WhenVisible
        data="enrolled_students"
        buffer={500}
        fallback={
          <p className="text-muted-foreground py-8 text-center text-sm">
            Loading students…
          </p>
        }
      >
        <StudentGrid students={students ?? []} />
      </WhenVisible>
    </div>
  )
}
