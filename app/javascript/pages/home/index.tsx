import type { Instructor } from "@/types"

import { CourseCategories } from "./components/CourseCategories"
import { HeroSection } from "./components/HeroSection"
import { InstructorsGrid } from "./components/InstructorsGrid"
import { StatsBar } from "./components/StatsBar"
import { Testimonials } from "./components/Testimonials"

interface HomeProps {
  instructors: Instructor[]
}

export default function Home({ instructors }: HomeProps) {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <CourseCategories />
      <InstructorsGrid instructors={instructors} />
      <Testimonials />
    </>
  )
}
