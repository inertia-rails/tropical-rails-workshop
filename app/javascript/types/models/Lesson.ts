export interface Lesson {
  id: number
  course_id: number
  title: string
  description: string
  position: number
  scheduled_at: string | null
  duration_minutes: number | null
  cover_image_url: string | null
}
