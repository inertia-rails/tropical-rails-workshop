import { Head, Link, router, usePage } from "@inertiajs/react"

import { UserAvatar } from "@/components/UserAvatar"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"
import * as r from "@/routes"

export function AppLayout({
  title,
  children,
}: {
  title?: string
  children: React.ReactNode
}) {
  const { auth } = usePage().props

  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <Head
        title={title ? `${title} — Bossanertia` : "Bossanertia — Music School"}
      />

      <Toaster richColors position="top-right" />

      <header className="border-border/60 bg-background/90 sticky top-0 z-50 border-b backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-primary text-xl font-bold tracking-tight"
          >
            Bossanertia
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href={r.courses.index()}
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              Courses
            </Link>

            {auth.user ? (
              <>
                <div className="flex items-center gap-2">
                  <UserAvatar name={auth.user.name} />
                  <span className="text-sm font-medium">{auth.user.name}</span>
                </div>
                <Link
                  href={r.sessions.destroy()}
                  onBefore={() => router.clearHistory()}
                  as="button"
                  className="text-muted-foreground hover:text-foreground cursor-pointer text-sm font-medium transition-colors"
                >
                  Log out
                </Link>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link href={r.sessions.new()}>Log in</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link href={r.registrations.new()}>Sign up</Link>
                </Button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-navy text-navy-foreground">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="space-y-1 text-center sm:text-left">
              <p className="font-bold text-white">Bossanertia</p>
              <p className="text-navy-foreground/60 text-xs">
                Where rhythm meets learning.
              </p>
            </div>
            <nav className="text-navy-foreground/70 flex gap-6 text-sm">
              <Link
                href={r.courses.index()}
                className="hover:text-navy-foreground transition-colors"
              >
                Courses
              </Link>
              <Link
                href={r.about.index()}
                className="hover:text-navy-foreground transition-colors"
              >
                About
              </Link>
            </nav>
            <p className="text-navy-foreground/50 text-xs">
              &copy; {new Date().getFullYear()} Bossanertia
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
