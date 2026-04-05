interface Props {
  label: string
  error?: string[]
  children: React.ReactNode
}

export function FormField({ label, error, children }: Props) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium">{label}</label>
      {children}
      {error && <p className="text-destructive text-sm">{error.join(", ")}</p>}
    </div>
  )
}
