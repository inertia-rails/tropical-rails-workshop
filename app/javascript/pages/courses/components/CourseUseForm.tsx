import { useForm } from "@inertiajs/react"

import { FormField } from "@/components/FormField"
import { ImageField } from "@/components/ImageField"
import { UploadProgress } from "@/components/UploadProgress"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import * as r from "@/routes"
import type { Course, CourseForm, Instructor } from "@/types"

interface Props {
  course?: Course
  instructors: Instructor[]
}

export function CourseUseForm({ course, instructors }: Props) {
  const isEdit = !!course
  const route = isEdit
    ? () => r.courses.update(course.id)
    : () => r.courses.create()

  const form = useForm<CourseForm>(route, {
    title: course?.title ?? "",
    description: course?.description ?? "",
    instructor_id: course?.instructor.id ?? instructors[0]?.id ?? null,
    category: course?.category ?? "guitar",
    level: course?.level ?? "beginner",
    cover_image: null,
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    form.submit({
      preserveState: true,
      onSuccess: () => !isEdit && form.reset(),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Title" error={form.errors.title}>
        <Input
          name="title"
          placeholder="Course title"
          value={form.data.title}
          onChange={(e) => form.setData("title", e.target.value)}
          onBlur={() => form.validate("title")}
        />
        {form.validating && (
          <p className="text-muted-foreground text-xs">Checking…</p>
        )}
      </FormField>

      <FormField label="Description" error={form.errors.description}>
        <Textarea
          name="description"
          placeholder="Description"
          rows={3}
          value={form.data.description}
          onChange={(e) => form.setData("description", e.target.value)}
          onBlur={() => form.validate("description")}
        />
      </FormField>

      <FormField label="Instructor" error={form.errors.instructor_id}>
        <select
          name="instructor_id"
          value={form.data.instructor_id ?? ""}
          onChange={(e) =>
            form.setData("instructor_id", Number(e.target.value))
          }
          className="border-input bg-background flex h-9 w-full rounded-md border px-3 py-1 text-sm"
        >
          {instructors.map((i) => (
            <option key={i.id} value={i.id}>
              {i.name}
            </option>
          ))}
        </select>
      </FormField>

      <ImageField
        name="cover_image"
        existingUrl={course?.cover_image_url}
        error={form.errors.cover_image}
      />

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Category" error={form.errors.category}>
          <select
            name="category"
            value={form.data.category}
            onChange={(e) =>
              form.setData("category", e.target.value as CourseForm["category"])
            }
            className="border-input bg-background flex h-9 w-full rounded-md border px-3 py-1 text-sm"
          >
            <option value="guitar">Guitar</option>
            <option value="singing">Singing</option>
            <option value="dance">Dance</option>
          </select>
        </FormField>

        <FormField label="Level" error={form.errors.level}>
          <select
            name="level"
            value={form.data.level}
            onChange={(e) =>
              form.setData("level", e.target.value as CourseForm["level"])
            }
            className="border-input bg-background flex h-9 w-full rounded-md border px-3 py-1 text-sm"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </FormField>
      </div>

      <UploadProgress progress={form.progress} />

      <div className="flex items-center gap-3 pt-4">
        <Button
          type="submit"
          disabled={form.processing}
          className="cursor-pointer"
        >
          {form.processing
            ? isEdit
              ? "Saving..."
              : "Creating..."
            : isEdit
              ? "Save Changes"
              : "Create Course"}
        </Button>
      </div>
    </form>
  )
}
