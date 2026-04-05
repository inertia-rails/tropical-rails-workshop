import { Form } from "@inertiajs/react"

import { FormField } from "@/components/FormField"
import { ImageField } from "@/components/ImageField"
import { UploadProgress } from "@/components/UploadProgress"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import * as r from "@/routes"
import type { Course, Instructor } from "@/types"

interface Props {
  course?: Course
  instructors: Instructor[]
}

export function CourseFormComponent({ course, instructors }: Props) {
  const isEdit = !!course

  return (
    <Form
      action={isEdit ? r.courses.update(course.id) : r.courses.create()}
      resetOnSuccess={!isEdit}
      validationTimeout={500}
      options={{ preserveState: true }}
    >
      {({ errors, processing, validate, invalid, validating }) => (
        <>
          <div className="space-y-4">
            <FormField
              label="Title"
              error={invalid("title") ? errors.title : undefined}
            >
              <Input
                name="title"
                placeholder="Course title"
                defaultValue={course?.title}
                onBlur={() => validate("title")}
              />
              {validating && (
                <p className="text-muted-foreground text-xs">Checking…</p>
              )}
            </FormField>

            <FormField
              label="Description"
              error={invalid("description") ? errors.description : undefined}
            >
              <Textarea
                name="description"
                placeholder="Description"
                rows={3}
                defaultValue={course?.description}
                onBlur={() => validate("description")}
              />
            </FormField>

            <FormField label="Instructor" error={errors.instructor_id}>
              <select
                name="instructor_id"
                defaultValue={String(
                  course?.instructor.id ?? instructors[0]?.id ?? "",
                )}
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
              error={errors.cover_image}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Category" error={errors.category}>
                <select
                  name="category"
                  defaultValue={course?.category ?? "guitar"}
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
                  defaultValue={course?.level ?? "beginner"}
                  className="border-input bg-background flex h-9 w-full rounded-md border px-3 py-1 text-sm"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </FormField>
            </div>
          </div>

          <UploadProgress />

          <div className="flex items-center gap-3 pt-4">
            <Button
              type="submit"
              disabled={processing}
              className="cursor-pointer"
            >
              {processing
                ? isEdit
                  ? "Saving..."
                  : "Creating..."
                : isEdit
                  ? "Save Changes"
                  : "Create Course"}
            </Button>
          </div>
        </>
      )}
    </Form>
  )
}
