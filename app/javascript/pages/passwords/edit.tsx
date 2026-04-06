import { Form, Head } from "@inertiajs/react"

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

interface Props {
  token: string
}

export default function Edit({ token }: Props) {
  return (
    <>
      <Head title="Reset password — Bossanertia" />
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Update your password</CardTitle>
          <CardDescription>Enter your new password below</CardDescription>
        </CardHeader>
        <CardContent>
          <Form action={r.passwords.update(token)}>
            {({ errors, processing }) => (
              <div className="space-y-4">
                <FormField label="New password" error={errors.password}>
                  <Input
                    id="password"
                    type="password"
                    name="password"
                    autoComplete="new-password"
                    autoFocus
                  />
                </FormField>

                <FormField
                  label="Confirm password"
                  error={errors.password_confirmation}
                >
                  <Input
                    id="password_confirmation"
                    type="password"
                    name="password_confirmation"
                    autoComplete="new-password"
                  />
                </FormField>

                <Button
                  type="submit"
                  disabled={processing}
                  className="w-full cursor-pointer"
                >
                  {processing ? "Saving..." : "Save new password"}
                </Button>
              </div>
            )}
          </Form>
        </CardContent>
      </Card>
    </>
  )
}
