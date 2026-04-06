import { createInertiaApp } from "@inertiajs/react"

import { registerFlashListener } from "@/hooks/use-flash"
import { AppLayout } from "@/layouts/app-layout"
import { AuthLayout } from "@/layouts/auth-layout"

const AUTH_PAGES = ["sessions/", "registrations/", "passwords/"]

registerFlashListener()

void createInertiaApp({
  strictMode: true,
  pages: "../pages",
  layout: (page) =>
    AUTH_PAGES.some((p) => page.startsWith(p)) ? AuthLayout : AppLayout,
  defaults: {
    form: {
      forceIndicesArrayFormatInFormData: false,
      withAllErrors: true,
    },
    visitOptions: () => ({
      queryStringArrayFormat: "brackets",
    }),
  },
})
