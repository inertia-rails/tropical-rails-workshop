# Section 1: Building an New Application

## Demo: Creating a new application

* Run `rails new bossanertia -m https://raw.githubusercontent.com/inertia-rails/generator/dist/template.rb`
* `bin/dev` starts Rails + Vite together

### Key files

* Inertia client entrypoint: `app/javascript/entrypoints/inertia.tsx`
* Vite configuration: `vite.config.ts`
* Base Inertia controller: `app/controllers/inertia_controller.rb`
* Rails layout: `app/views/layouts/application.html.erb`

### Pages as views

* Pages live in `app/javascript/pages/`
* Convention based resolution `pages/home/index.tsx` → `HomeController#index`
* Rails routes drive everything
* `render inertia: { key: value }` passes props to the component

```tsx
export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <CourseCategories />
      <InstructorsGrid />
      <Testimonials />
    </>
  )
}
```

### Resources

[Customizing the app client-side](https://inertia-rails.dev/guide/client-side-setup#customizing-the-app)
