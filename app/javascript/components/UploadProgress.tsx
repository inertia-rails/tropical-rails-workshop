import { useFormContext } from "@inertiajs/react"

interface Props {
  progress?: { percentage?: number } | null
}

export function UploadProgress({ progress: progressProp }: Props = {}) {
  const form = useFormContext()
  const progress = progressProp ?? form?.progress

  if (!progress) return null

  return (
    <div className="space-y-1">
      <div className="bg-secondary h-2 w-full overflow-hidden rounded-full">
        <div
          className="bg-primary h-full rounded-full transition-all duration-150"
          style={{ width: `${progress.percentage ?? 0}%` }}
        />
      </div>
      <p className="text-muted-foreground text-xs">
        Uploading… {progress.percentage ?? 0}%
      </p>
    </div>
  )
}
