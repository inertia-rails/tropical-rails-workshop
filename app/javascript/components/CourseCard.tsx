import { Link } from "@inertiajs/react"

import { CourseCategoryIcon } from "@/components/CourseCategoryIcon"
import { CourseLevelBadge } from "@/components/CourseLevelBadge"
import { FavoriteButtonVisit as FavoriteButton } from "@/components/FavoriteButtonVisit"
// import { FavoriteButtonHttp as FavoriteButton } from "@/components/FavoriteButtonHttp"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { capitalize } from "@/lib/utils"
import * as r from "@/routes"
import type { Course } from "@/types"

export default function CourseCard({ course }: { course: Course }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      {course.cover_image_url && (
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={course.cover_image_url}
            alt={course.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <CardContent className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-2">
          <div className="bg-primary/10 inline-flex size-10 items-center justify-center rounded-lg">
            <CourseCategoryIcon category={course.category} />
          </div>
          <CourseLevelBadge level={course.level} />
        </div>

        <div className="flex-1 space-y-1">
          <h2 className="leading-snug font-semibold">{course.title}</h2>
          <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            {capitalize(course.category)}
          </p>
          {course.description && (
            <p className="text-muted-foreground pt-1 text-sm leading-relaxed">
              {course.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <p className="text-muted-foreground text-xs">
            with {course.instructor.name}
          </p>
          <div className="flex items-center gap-2">
            <FavoriteButton course={course} />
            <Button size="sm" variant="outline" asChild>
              <Link href={r.courses.show(course.id)} prefetch="hover">
                View
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
