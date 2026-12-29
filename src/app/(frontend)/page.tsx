// Placeholder homepage until Phase 3 (pages). Kept static on purpose: it
// doesn't read Payload yet, so it needs no `revalidate`. Every data page
// added later must set `export const revalidate = 60`.
export default function HomePage() {
  return (
    <section className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-bold text-brand sm:text-5xl">Fruitville PTO</h1>
      <p className="text-lg">Our new website is on its way.</p>
    </section>
  )
}
