export default function Home() {
  return (
    <main className="min-h-screen bg-background px-5 py-12 text-foreground md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="space-y-3">
          <p className="font-mono text-sm text-emerald-400">PHASE 3.3 / STYLING TEST</p>

          <h1 className="text-4xl font-bold md:text-5xl lg:text-6xl">BG Portfolio</h1>

          <p className="text-zinc-400">Building software. Solving problems.</p>
        </header>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {["TypeScript", "Next.js", "Tailwind CSS"].map((technology) => (
            <div key={technology} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h2 className="text-xl font-semibold">{technology}</h2>

              <p className="mt-2 text-sm text-zinc-400">Styling verification</p>
            </div>
          ))}
        </section>

        <button
          type="button"
          className="rounded-lg bg-emerald-500 px-5 py-3 font-medium text-zinc-950 transition-colors hover:bg-emerald-400"
        >
          Test button
        </button>
      </div>
    </main>
  );
}
