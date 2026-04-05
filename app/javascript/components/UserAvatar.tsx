export function UserAvatar({ name }: { name: string }) {
  const initial = name.charAt(0).toUpperCase()

  return (
    <span className="bg-primary text-primary-foreground inline-flex size-8 items-center justify-center rounded-full text-sm font-semibold">
      {initial}
    </span>
  )
}
