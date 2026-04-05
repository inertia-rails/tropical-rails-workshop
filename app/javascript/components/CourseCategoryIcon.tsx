import { Guitar, Mic2, Music2 } from "lucide-react"

import type { Course } from "@/types"

const ICONS: Record<
  Course["category"],
  { icon: React.ElementType; color: string }
> = {
  guitar: { icon: Guitar, color: "text-primary" },
  singing: { icon: Mic2, color: "text-blue" },
  dance: { icon: Music2, color: "text-primary" },
}

export function CourseCategoryIcon({
  category,
  className = "size-5",
}: {
  category: Course["category"]
  className?: string
}) {
  const { icon: Icon, color } = ICONS[category]
  return <Icon className={`${className} ${color}`} />
}
