import { createInertiaApp } from "@inertiajs/react"

import { registerFlashListener } from "@/hooks/use-flash"

registerFlashListener()

void createInertiaApp({
  strictMode: true,
  pages: "../pages",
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
