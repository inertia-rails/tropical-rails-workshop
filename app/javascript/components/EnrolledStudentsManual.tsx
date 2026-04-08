import { router } from "@inertiajs/react"

import { type EnrolledStudent, StudentGrid } from "@/components/StudentGrid"
import { Button } from "@/components/ui/button"

export function EnrolledStudentsManual({
  students,
}: {
  students?: EnrolledStudent[]
}) {
  return (
    <div className="mt-16">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">
          Enrolled Students
        </h2>
        <Button
          variant="outline"
          size="sm"
          className="cursor-pointer"
          onClick={() => router.reload({ only: ["enrolled_students"] })}
        >
          {students ? "Reload Students" : "Load Students"}
        </Button>
      </div>

      {students === undefined ? (
        <p className="text-muted-foreground py-8 text-center text-sm">
          Click &quot;Load Students&quot; to fetch the student list.
        </p>
      ) : (
        <StudentGrid students={students} />
      )}
    </div>
  )
}
