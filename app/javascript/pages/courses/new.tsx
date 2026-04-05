import { Head, Link, router, usePage } from "@inertiajs/react"
import { useState } from "react"

import { FormField } from "@/components/FormField"
import { ImageField } from "@/components/ImageField"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { AppLayout } from "@/layouts/app-layout"
import type { Instructor } from "@/types"

interface Props {
  instructors: Instructor[]
}

export default function CoursesNew({ instructors }: Props) {
  const { errors } = usePage().props
  const [processing, setProcessing] = useState(false)

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    router.post("/courses", new FormData(e.currentTarget), {
      preserveScroll: true,
      onBefore: () => setProcessing(true),
      onFinish: () => setProcessing(false),
    })
  }

  return (
    <AppLayout>
      <Head title="New Course — Bossanertia" />
      <section className="mx-auto max-w-2xl px-6 py-14">
        <Link
          href="/courses"
          className="text-muted-foreground hover:text-foreground mb-8 inline-flex items-center gap-1 text-sm transition-colors"
        >
          ← All Courses
        </Link>

        <h1 className="mt-4 mb-8 text-3xl font-bold tracking-tight">
          New Course
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Title" error={errors.title}>
            <Input name="title" placeholder="Course title" />
          </FormField>

          <FormField label="Description" error={errors.description}>
            <Textarea name="description" placeholder="Description" rows={3} />
          </FormField>

          <FormField label="Instructor" error={errors.instructor_id}>
            <select
              name="instructor_id"
              defaultValue={String(instructors[0]?.id ?? "")}
              className="border-input bg-background flex h-9 w-full rounded-md border px-3 py-1 text-sm"
            >
              {instructors.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ))}
            </select>
          </FormField>

          <ImageField name="cover_image" error={errors.cover_image} />

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Category" error={errors.category}>
              <select
                name="category"
                defaultValue="guitar"
                className="border-input bg-background flex h-9 w-full rounded-md border px-3 py-1 text-sm"
              >
                <option value="guitar">Guitar</option>
                <option value="singing">Singing</option>
                <option value="dance">Dance</option>
              </select>
            </FormField>

            <FormField label="Level" error={errors.level}>
              <select
                name="level"
                defaultValue="beginner"
                className="border-input bg-background flex h-9 w-full rounded-md border px-3 py-1 text-sm"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </FormField>
          </div>

          <div className="flex items-center gap-3 pt-4">
            <Button
              type="submit"
              disabled={processing}
              className="cursor-pointer"
            >
              {processing ? "Creating..." : "Create Course"}
            </Button>
            <Button variant="outline" asChild className="cursor-pointer">
              <Link href="/courses">Cancel</Link>
            </Button>
          </div>
        </form>
      </section>
    </AppLayout>
  )
}
