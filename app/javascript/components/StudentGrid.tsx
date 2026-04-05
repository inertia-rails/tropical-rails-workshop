export interface EnrolledStudent {
  id: number
  name: string
  email: string
}

export function StudentGrid({ students }: { students: EnrolledStudent[] }) {
  if (students.length === 0) {
    return (
      <p className="text-muted-foreground py-8 text-center text-sm">
        No students enrolled yet.
      </p>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {students.map((student) => (
        <div
          key={student.id}
          className="flex items-center gap-3 rounded-md border p-3"
        >
          <div className="bg-primary/10 text-primary flex size-10 items-center justify-center rounded-full text-sm font-semibold">
            {student.name.slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{student.name}</p>
            <p className="text-muted-foreground truncate text-xs">
              {student.email}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
