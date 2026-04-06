import { Form, Head, Link } from "@inertiajs/react"

import { FormField } from "@/components/FormField"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import * as r from "@/routes"

export default function New() {
  return (
    <>
      <Head title="Log in — Bossanertia" />
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome back</CardTitle>
          <CardDescription>Log in to your Bossanertia account</CardDescription>
        </CardHeader>
        <CardContent>
          <Form action={r.sessions.create()}>
            {({ errors, processing }) => (
              <div className="space-y-4">
                <FormField label="Email" error={errors.email}>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    autoFocus
                  />
                </FormField>

                <FormField label="Password">
                  <Input
                    id="password"
                    type="password"
                    name="password"
                    autoComplete="current-password"
                  />
                </FormField>

                <Button
                  type="submit"
                  disabled={processing}
                  className="w-full cursor-pointer"
                >
                  {processing ? "Logging in..." : "Log in"}
                </Button>

                <div className="text-muted-foreground space-y-1 text-center text-sm">
                  <p>
                    Don&apos;t have an account?{" "}
                    <Link
                      href={r.registrations.new()}
                      className="text-primary hover:underline"
                    >
                      Sign up
                    </Link>
                  </p>
                  <p>
                    <Link
                      href={r.passwords.new()}
                      className="text-primary hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </p>
                </div>
              </div>
            )}
          </Form>
        </CardContent>
      </Card>
    </>
  )
}
