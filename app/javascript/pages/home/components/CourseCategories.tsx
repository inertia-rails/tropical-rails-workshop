import { Link } from "@inertiajs/react"
import { Guitar, Mic2, Music2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import * as r from "@/routes"

const courses = [
  {
    icon: Guitar,
    category: "Guitar",
    tagline: "Fingerpicking, chords & the bossa nova touch",
    description:
      "From classical technique to samba-jazz voicings — learn the guitar styles that defined a generation.",
    badge: "Most popular",
  },
  {
    icon: Mic2,
    category: "Singing",
    tagline: "Vocal technique, jazz & MPB repertoire",
    description:
      "Develop your tone, breath control, and phrasing with instructors rooted in the Brazilian vocal tradition.",
    badge: null,
  },
  {
    icon: Music2,
    category: "Dance",
    tagline: "Samba, forró & contemporary movement",
    description:
      "Feel the rhythm from the ground up — foundational footwork to expressive partnering.",
    badge: null,
  },
]

export function CourseCategories() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 space-y-2 text-center">
        <h2 className="text-3xl font-bold">Choose your discipline</h2>
        <p className="text-muted-foreground">Three paths, one community.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {courses.map(
          ({ icon: Icon, category, tagline, description, badge }) => (
            <Card
              key={category}
              className="group relative overflow-hidden transition-shadow hover:shadow-md"
            >
              {badge && (
                <Badge className="absolute top-4 right-4 text-xs">
                  {badge}
                </Badge>
              )}
              <CardContent className="space-y-4 p-6">
                <div className="bg-primary/10 text-primary inline-flex size-12 items-center justify-center rounded-xl">
                  <Icon className="size-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold">{category}</h3>
                  <p className="text-primary text-sm font-medium">{tagline}</p>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {description}
                </p>
                <Link
                  href={r.courses.index()}
                  className="text-primary inline-flex items-center gap-1 text-sm font-medium hover:underline"
                >
                  Browse {category} courses →
                </Link>
              </CardContent>
            </Card>
          ),
        )}
      </div>
    </section>
  )
}
