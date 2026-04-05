import { ImagePlus, X } from "lucide-react"
import { useCallback, useRef, useState } from "react"

import { Button } from "@/components/ui/button"

interface ImageFieldProps {
  name: string
  existingUrl?: string | null
  label?: string
  error?: string[]
}

export function ImageField({
  name,
  existingUrl,
  label = "Cover image",
  error,
}: ImageFieldProps) {
  const [preview, setPreview] = useState<string | null>(existingUrl ?? null)
  const inputRef = useRef<HTMLInputElement>(null)

  const removed = !preview && !!existingUrl

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      setPreview((prev) => {
        if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev)
        return URL.createObjectURL(file)
      })
    }
  }

  function handleRemove() {
    setPreview((prev) => {
      if (prev?.startsWith("blob:")) URL.revokeObjectURL(prev)
      return null
    })
    if (inputRef.current) inputRef.current.value = ""
  }

  const openFilePicker = useCallback(() => inputRef.current?.click(), [])

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>

      <div className="relative h-40 w-64">
        {preview ? (
          <>
            <button
              type="button"
              onClick={openFilePicker}
              className="h-full w-full cursor-pointer overflow-hidden rounded-lg border"
            >
              <img
                src={preview}
                alt="Preview"
                className="h-full w-full object-cover"
              />
            </button>
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute -top-2 -right-2 size-6 cursor-pointer rounded-full"
              onClick={handleRemove}
            >
              <X className="size-3" />
            </Button>
          </>
        ) : (
          <button
            type="button"
            onClick={openFilePicker}
            className="border-border text-muted-foreground hover:border-primary/50 hover:text-foreground flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed transition-colors"
          >
            <ImagePlus className="size-8" />
            <span className="text-sm">Click to upload</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        name={name}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
      {removed && <input type="hidden" name={`remove_${name}`} value="1" />}

      {error && <p className="text-destructive text-sm">{error.join(", ")}</p>}
    </div>
  )
}
