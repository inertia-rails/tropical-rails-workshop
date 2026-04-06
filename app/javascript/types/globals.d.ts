import type { FlashData, LayoutProps, SharedProps } from "@/types"

declare module "@inertiajs/core" {
  export interface InertiaConfig {
    sharedPageProps: SharedProps
    flashDataType: FlashData
    errorValueType: string[]
    layoutProps: LayoutProps
  }
}
