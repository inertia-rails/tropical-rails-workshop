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
      <Head title="Forgot password — Bossanertia" />
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Forgot your password?</CardTitle>
          <CardDescription>
            Enter your email and we&apos;ll send reset instructions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form action={r.passwords.create()}>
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

                <Button
                  type="submit"
                  disabled={processing}
                  className="w-full cursor-pointer"
                >
                  {processing ? "Sending..." : "Email reset instructions"}
                </Button>

                <p className="text-muted-foreground text-center text-sm">
                  <Link
                    href={r.sessions.new()}
                    className="text-primary hover:underline"
                  >
                    Back to login
                  </Link>
                </p>
              </div>
            )}
          </Form>
        </CardContent>
      </Card>
    </>
  )
}
