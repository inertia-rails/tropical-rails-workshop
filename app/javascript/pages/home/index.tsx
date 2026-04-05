import { Head } from "@inertiajs/react"

import { AppLayout } from "@/layouts/app-layout"
import type { Instructor } from "@/types"

import { CourseCategories } from "./components/CourseCategories"
import { HeroSection } from "./components/HeroSection"
import { InstructorsGrid } from "./components/InstructorsGrid"
import { StatsBar } from "./components/StatsBar"
import { Testimonials } from "./components/Testimonials"

// interface HomeProps {
//   instructors: Instructor[]
// }

export default function Home() {
  // TODO: replace with real data passed from controller
  const instructors = [] as Instructor[]

  return (
    <AppLayout>
      <Head title="Bossanertia — Music School" />

      <HeroSection />
      <StatsBar />
      <CourseCategories />
      <InstructorsGrid instructors={instructors} />
      <Testimonials />
    </AppLayout>
  )
}
