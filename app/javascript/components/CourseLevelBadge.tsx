import { Badge } from "@/components/ui/badge"
import { capitalize } from "@/lib/utils"
import type { Course } from "@/types"

const VARIANT: Record<Course["level"], "default" | "secondary" | "outline"> = {
  beginner: "secondary",
  intermediate: "default",
  advanced: "outline",
}

export function CourseLevelBadge({ level }: { level: Course["level"] }) {
  return <Badge variant={VARIANT[level]}>{capitalize(level)}</Badge>
}
