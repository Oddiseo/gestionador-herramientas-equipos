function Home() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-slate-950 px-6 text-center">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-10 py-12 shadow-2xl shadow-black/40">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Hola Mundo
        </h1>
        <p className="mt-4 text-base text-slate-400 sm:text-lg">
          React + TypeScript + Vite + Tailwind CSS + React Router
        </p>
      </div>
    </main>
  )
}

export default Home
