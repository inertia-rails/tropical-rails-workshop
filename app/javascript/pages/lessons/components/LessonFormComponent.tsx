import { Form } from "@inertiajs/react"

import { FormField } from "@/components/FormField"
import { ImageField } from "@/components/ImageField"
import { UploadProgress } from "@/components/UploadProgress"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import * as r from "@/routes"

interface Props {
  courseId: number
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LessonFormComponent({ courseId, onOpenChange }: Props) {
  return (
    <Form
      action={r.lessons.create(courseId)}
      resetOnSuccess
      validationTimeout={500}
      options={{ preserveState: true }}
      onSuccess={() => onOpenChange(false)}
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
                placeholder="Lesson title"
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
                onBlur={() => validate("description")}
              />
            </FormField>

            <ImageField name="cover_image" error={errors.cover_image} />

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Scheduled at" error={errors.scheduled_at}>
                <Input name="scheduled_at" type="datetime-local" />
              </FormField>
              <FormField label="Duration (min)" error={errors.duration_minutes}>
                <Input
                  name="duration_minutes"
                  type="number"
                  min="1"
                  placeholder="45"
                />
              </FormField>
            </div>
          </div>

          <UploadProgress />

          <div className="flex items-center gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="cursor-pointer"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={processing}
              className="cursor-pointer"
            >
              {processing ? "Creating…" : "Create Lesson"}
            </Button>
          </div>
        </>
      )}
    </Form>
  )
}
