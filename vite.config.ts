import inertia from "@inertiajs/vite"
import babel from "@rolldown/plugin-babel"
import tailwindcss from "@tailwindcss/vite"
import react, { reactCompilerPreset } from "@vitejs/plugin-react"
import rails from "rails-vite-plugin"
import { defineConfig } from "vite"

export default defineConfig(({ command }) => ({
  ssr: {
    noExternal: command === "build" ? true : undefined,
    external:
      command === "serve"
        ? ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime"]
        : undefined,
  },
  plugins: [
    rails({ ssr: "entrypoints/inertia.tsx" }),
    inertia({ ssr: "app/javascript/entrypoints/inertia.tsx" }),
    tailwindcss(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
}))
