import { router } from "@inertiajs/react"
import { Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import * as r from "@/routes"
import type { Course } from "@/types"

export function FavoriteButtonVisit({ course }: { course: Course }) {
  const handleFavorite = () => {
    router
      .optimistic<{ courses: Course[] }>(({ courses }) => ({
        courses: courses.map((c) =>
          c.id === course.id ? { ...c, favorited: !course.favorited } : c,
        ),
      }))
      .visit(r.courseFavorite({ courseId: course.id }).url, {
        method: course.favorited ? "delete" : "post",
        preserveState: true,
        preserveScroll: true,
      })
  }

  return (
    <Button
      size="sm"
      variant="ghost"
      onClick={handleFavorite}
      className="cursor-pointer"
      aria-label={course.favorited ? "Unfavorite" : "Favorite"}
    >
      <Heart
        className={`size-4 ${course.favorited ? "fill-red-500 text-red-500" : ""}`}
      />
    </Button>
  )
}
