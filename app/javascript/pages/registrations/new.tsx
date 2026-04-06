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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import * as r from "@/routes"

export default function New() {
  return (
    <>
      <Head title="Sign up — Bossanertia" />
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Create an account</CardTitle>
          <CardDescription>Join Bossanertia and start learning</CardDescription>
        </CardHeader>
        <CardContent>
          <Form
            action={r.registrations.create()}
            validationTimeout={500}
          >
            {({ errors, processing, validate, invalid, validating }) => (
              <div className="space-y-4">
                <FormField
                  label="Name"
                  error={invalid("name") ? errors.name : undefined}
                >
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    autoFocus
                    onBlur={() => validate("name")}
                  />
                </FormField>

                <FormField
                  label="Email"
                  error={invalid("email") ? errors.email : undefined}
                >
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    onBlur={() => validate("email")}
                  />
                  {validating && (
                    <p className="text-muted-foreground text-xs">Checking...</p>
                  )}
                </FormField>

                <FormField label="Password" error={errors.password}>
                  <Input
                    id="password"
                    type="password"
                    name="password"
                    autoComplete="new-password"
                  />
                </FormField>

                <FormField label="Confirm password">
                  <Input
                    id="password_confirmation"
                    type="password"
                    name="password_confirmation"
                    autoComplete="new-password"
                  />
                </FormField>

                <FormField label="I am a...">
                  <Select name="role" defaultValue="student">
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">Student</SelectItem>
                      <SelectItem value="instructor">Instructor</SelectItem>
                    </SelectContent>
                  </Select>
                </FormField>

                <Button
                  type="submit"
                  disabled={processing}
                  className="w-full cursor-pointer"
                >
                  {processing ? "Creating account..." : "Sign up"}
                </Button>

                <p className="text-muted-foreground text-center text-sm">
                  Already have an account?{" "}
                  <Link
                    href={r.sessions.new()}
                    className="text-primary hover:underline"
                  >
                    Log in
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
