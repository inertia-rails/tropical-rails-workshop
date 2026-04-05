import { Course } from "@/types/models"

export type * from "./models"

export interface FlashData {
  notice?: string
  alert?: string
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface SharedProps {}

export type CourseForm = Omit<
  Course,
  "id" | "favorited" | "cover_image_url" | "instructor"
> & {
  cover_image: File | null
  instructor_id: number | null
}
