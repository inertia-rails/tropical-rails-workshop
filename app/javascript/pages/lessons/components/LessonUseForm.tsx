import { useForm } from "@inertiajs/react"

import { FormField } from "@/components/FormField"
import { ImageField } from "@/components/ImageField"
import { LessonDescriptionAssistant } from "@/components/LessonDescriptionAssistant"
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

export function LessonUseForm({ courseId, onOpenChange }: Props) {
  const form = useForm(() => r.lessons.create(courseId), {
    title: "",
    description: "",
    cover_image: null as File | null,
    scheduled_at: "",
    duration_minutes: "",
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    form.submit({
      preserveState: true,
      onSuccess: () => {
        form.reset()
        onOpenChange(false)
      },
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField label="Title" error={form.errors.title}>
        <Input
          name="title"
          placeholder="Lesson title"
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

      <LessonDescriptionAssistant
        onUseDescription={(text) => form.setData("description", text)}
      />

      <ImageField name="cover_image" error={form.errors.cover_image} />

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Scheduled at" error={form.errors.scheduled_at}>
          <Input
            name="scheduled_at"
            type="datetime-local"
            value={form.data.scheduled_at}
            onChange={(e) => form.setData("scheduled_at", e.target.value)}
          />
        </FormField>
        <FormField label="Duration (min)" error={form.errors.duration_minutes}>
          <Input
            name="duration_minutes"
            type="number"
            min="1"
            placeholder="45"
            value={form.data.duration_minutes}
            onChange={(e) => form.setData("duration_minutes", e.target.value)}
          />
        </FormField>
      </div>

      <UploadProgress progress={form.progress} />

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
          disabled={form.processing}
          className="cursor-pointer"
        >
          {form.processing ? "Creating…" : "Create Lesson"}
        </Button>
      </div>
    </form>
  )
}
