import { Card, CardContent } from "@/components/ui/card"
import type { Instructor } from "@/types"

export function InstructorsGrid({
  instructors,
}: {
  instructors: Instructor[]
}) {
  return (
    <section className="bg-muted/30 border-border border-y">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12 space-y-2 text-center">
          <h2 className="text-3xl font-bold">Meet your instructors</h2>
          <p className="text-muted-foreground">
            Performers and educators who live the music they teach.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-3">
          {instructors.map(({ name }) => (
            <Card key={name} className="text-center">
              <CardContent className="space-y-4 p-6">
                <div className="bg-blue/15 text-blue mx-auto flex size-20 items-center justify-center rounded-full text-lg font-semibold">
                  {name.slice(0, 1).toUpperCase()}
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold">{name}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
