import { InfiniteScroll, Link, router, useRemember } from "@inertiajs/react"
import { useMemo } from "react"

import CourseCard from "@/components/CourseCard"
import { CourseCategoryIcon } from "@/components/CourseCategoryIcon"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { debounce } from "@/lib/debounce"
import * as r from "@/routes"
import type { Course } from "@/types"

interface CoursesIndexProps {
  courses: Course[]
  categories: Course["category"][]
  can_create: boolean
  filters: {
    category: Course["category"] | null
    search: string | null
  }
}

const CoursesIndex = ({
  courses,
  categories,
  can_create,
  filters,
}: CoursesIndexProps) => {
  const [search, setSearch] = useRemember(
    filters.search ?? "",
    "courses:search",
  )

  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        router.get(
          r.courses.index().url,
          {
            category: filters.category ?? undefined,
            search: value || undefined,
          },
          {
            preserveState: true,
            preserveScroll: true,
            replace: true,
            only: ["courses"],
          },
        )
      }, 300),
    [filters.category],
  )

  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-10 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">All Courses</h1>
            <p className="text-muted-foreground text-lg">
              Browse our full catalog across guitar, singing, and dance.
            </p>
          </div>
          {can_create && (
            <Button asChild className="cursor-pointer">
              <Link href={r.courses.new()}>New Course</Link>
            </Button>
          )}
        </div>

        <div className="mb-10 flex flex-wrap items-center gap-2">
          <Input
            type="search"
            placeholder="Search courses…"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              debouncedSearch(e.target.value)
            }}
            className="h-8 w-48"
          />

          <Button
            variant={filters.category === null ? "default" : "outline"}
            size="sm"
            asChild
          >
            <Link
              href={r.courses.index({
                query: { search: filters.search ?? undefined },
              })}
            >
              All
            </Link>
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filters.category === cat ? "default" : "outline"}
              size="sm"
              asChild
            >
              <Link
                href={r.courses.index({
                  query: { category: cat, search: filters.search ?? undefined },
                })}
              >
                <CourseCategoryIcon category={cat} className="mr-1.5 size-4" />
                <span className="capitalize">{cat}</span>
              </Link>
            </Button>
          ))}
        </div>

        {courses.length === 0 ? (
          <div className="text-muted-foreground py-24 text-center text-sm">
            No courses found.{" "}
            <Link
              href={r.courses.index()}
              className="text-primary hover:underline"
            >
              Clear filters
            </Link>
          </div>
        ) : (
          <InfiniteScroll
            data="courses"
            buffer={400}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            loading={
              <div className="text-muted-foreground col-span-full py-8 text-center text-sm">
                Loading more courses…
              </div>
            }
          >
            {courses.map((course) => {
              return <CourseCard course={course} key={course.id} />
            })}
          </InfiniteScroll>
        )}
      </section>
    </>
  )
}

CoursesIndex.layout = { title: "Courses" }

export default CoursesIndex
