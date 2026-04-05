import { Link } from "@inertiajs/react"
import { ChevronsRight, Guitar, Mic2, Music2 } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import * as r from "@/routes"

export function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <Badge variant="secondary" className="text-xs font-medium">
            🎵 Now enrolling — Spring 2026
          </Badge>
          <h1 className="text-5xl leading-tight font-bold tracking-tight lg:text-6xl">
            The music school that keeps you{" "}
            <span className="text-blue inline-flex items-center gap-1 italic">
              moving <ChevronsRight className="size-16 not-italic" />
            </span>
          </h1>
          <p className="text-muted-foreground max-w-md text-lg leading-relaxed">
            Bossanertia is a boutique music school rooted in the time honored
            traditions of HTTP, Ruby on Rails monoliths, and React.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button size="lg" asChild>
              <Link href={r.courses.index()}>Explore Courses</Link>
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <Link href={r.about.index()}>Meet the instructors →</Link>
            </Button>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="from-primary/25 via-blue/10 to-secondary border-border flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border bg-gradient-to-br">
            <div className="space-y-3 p-8 text-center">
              <div className="flex justify-center gap-4">
                <Guitar
                  className="text-primary size-15 animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <Mic2
                  className="text-blue size-15 animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <Music2
                  className="text-primary size-15 animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
