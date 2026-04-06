import type { Instructor } from "@/types"

export interface Course {
  id: number
  title: string
  description: string
  category: "guitar" | "singing" | "dance"
  level: "beginner" | "intermediate" | "advanced"
  cover_image_url: string | null
  favorited: boolean
  can_edit: boolean
  instructor: Instructor
}
