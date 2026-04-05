import { Link } from "@inertiajs/react"

import { Toaster } from "@/components/ui/sonner"

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-muted/30 flex min-h-screen flex-col items-center justify-center px-4">
      <Toaster richColors position="top-right" />

      <Link
        href="/"
        className="text-primary mb-8 text-2xl font-bold tracking-tight"
      >
        Bossanertia
      </Link>

      {children}
    </div>
  )
}
