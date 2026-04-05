import { router } from "@inertiajs/react"
import { toast } from "sonner"

import type { FlashData } from "@/types"

function showFlash(flash: FlashData) {
  if (flash.alert) {
    toast.error(flash.alert)
  }
  if (flash.notice) {
    toast(flash.notice)
  }
}

export function registerFlashListener() {
  return router.on("flash", (event) => {
    showFlash(event.detail.flash)
  })
}
