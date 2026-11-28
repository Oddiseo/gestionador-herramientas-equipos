function Home() {
  return (
    <main className="flex min-h-svh flex-col bg-blanco-hielo text-azul-medianoche">
      <header className="border-b border-gris-tecnico bg-blanco-puro">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-6 py-4">
          <span className="h-8 w-8 rounded-lg bg-rojo-carmesi" aria-hidden="true" />
          <span className="text-lg font-semibold tracking-tight">
            Gestionador de Herramientas y Equipos
          </span>
        </div>
      </header>

      <section className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-gris-tecnico bg-blanco-puro shadow-lg">
          <div className="h-1.5 bg-rojo-carmesi" />
          <div className="px-8 py-12 text-center sm:px-12">
            <span className="inline-flex items-center rounded-full bg-rojo-tinte px-3 py-1 text-xs font-semibold text-rojo-oscuro">
              Sistema operativo
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-azul-medianoche sm:text-5xl">
              Hola Mundo
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-gris-pizarra">
              Control de herramientas, equipos y certificaciones con una interfaz
              clara, ordenada y lista para trabajar.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                className="w-full rounded-lg bg-rojo-carmesi px-6 py-3 text-sm font-semibold text-blanco-puro transition-colors hover:bg-rojo-oscuro sm:w-auto"
              >
                Solicitar cotización
              </button>
              <a
                href="#"
                className="w-full rounded-lg border border-gris-tecnico px-6 py-3 text-sm font-semibold text-azul-acero transition-colors hover:border-azul-acero hover:text-azul-marino sm:w-auto"
              >
                Ver documentación
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gris-tecnico bg-blanco-puro">
        <p className="mx-auto max-w-5xl px-6 py-4 text-sm text-gris-pizarra">
          React + TypeScript + Vite + Tailwind CSS + React Router
        </p>
      </footer>
    </main>
  )
}

export default Home
