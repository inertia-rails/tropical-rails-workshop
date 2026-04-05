import { Award, BookOpen, Star, Users } from "lucide-react"

const stats = [
  { icon: Users, value: "500+", label: "Students", color: "text-blue" },
  { icon: BookOpen, value: "3", label: "Disciplines", color: "text-primary" },
  { icon: Award, value: "40+", label: "Instructors", color: "text-primary" },
  { icon: Star, value: "8+", label: "Years running", color: "text-blue" },
]

export function StatsBar() {
  return (
    <section className="bg-navy text-navy-foreground">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <dl className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map(({ icon: Icon, value, label, color }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 text-center"
            >
              <Icon className={`size-5 ${color}`} />
              <dt className="text-3xl font-bold">{value}</dt>
              <dd className="text-navy-foreground/60 text-sm">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
