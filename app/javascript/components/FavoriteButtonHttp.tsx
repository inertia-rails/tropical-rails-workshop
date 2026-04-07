import { useHttp } from "@inertiajs/react"
import { Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import * as r from "@/routes"
import type { Course } from "@/types"

export function FavoriteButtonHttp({ course }: { course: Course }) {
  const http = useHttp({ favorited: course.favorited })

  const toggle = () => {
    const willFavorite = !http.data.favorited
    http.optimistic(() => ({ favorited: willFavorite }))

    const url = r.courseFavorite({ courseId: course.id }).url
    if (willFavorite) {
      void http.post(url)
    } else {
      void http.delete(url)
    }
  }

  return (
    <Button
      size="sm"
      variant="ghost"
      onClick={toggle}
      className="cursor-pointer"
      aria-label={http.data.favorited ? "Unfavorite" : "Favorite"}
    >
      <Heart
        className={`size-4 ${http.data.favorited ? "fill-red-500 text-red-500" : ""}`}
      />
    </Button>
  )
}
