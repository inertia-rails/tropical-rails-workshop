import type { Course, User } from "@/types/models"

export type * from "./models"

export interface FlashData {
  notice?: string
  alert?: string
}

export interface SharedProps {
  auth: { user: User | null }
}

export interface LayoutProps {
  title: string
}

export type CourseForm = Omit<
  Course,
  "id" | "favorited" | "cover_image_url" | "instructor" | "can_edit"
> & {
  cover_image: File | null
  instructor_id: number | null
}
