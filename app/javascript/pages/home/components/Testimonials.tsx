import { Star } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"

const testimonials = [
  {
    quote:
      "I'd never picked up a guitar before Bossanertia. Three months in, I was playing 'Garota de Ipanema' for my family. The instructors are genuinely world-class.",
    name: "Priya M.",
    detail: "Guitar student, 6 months",
  },
  {
    quote:
      "The singing program completely changed how I hear music. Isabela's feedback is precise, encouraging, and always musical — never just mechanical.",
    name: "Tom R.",
    detail: "Singing student, 1 year",
  },
  {
    quote:
      "I signed up for samba to shake off some stress. I stayed because it became the most joyful part of my week. The community here is unlike anything else.",
    name: "Léa V.",
    detail: "Dance student, 8 months",
  },
]

export function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 space-y-2 text-center">
        <h2 className="text-3xl font-bold">What our students say</h2>
        <p className="text-muted-foreground">
          Real feedback from real musicians.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {testimonials.map(({ quote, name, detail }) => (
          <Card key={name} className="flex flex-col">
            <CardContent className="flex flex-1 flex-col justify-between gap-6 p-6">
              <div className="space-y-3">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="fill-primary text-primary size-4"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed italic">
                  &quot;{quote}&quot;
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold">{name}</p>
                <p className="text-muted-foreground text-xs">{detail}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
