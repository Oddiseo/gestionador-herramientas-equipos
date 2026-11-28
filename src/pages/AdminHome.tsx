import AdminHeader from '../components/AdminHeader.tsx'
import DashboardTile from '../components/DashboardTile.tsx'
import PrimaryActionButton from '../components/PrimaryActionButton.tsx'
import { adminSections } from '../data/adminSections.ts'

function AdminHome() {
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-blanco-hielo px-6 py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-rojo-coral/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-azul-acero/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/3 top-1/4 h-64 w-64 rounded-full bg-azul-marino/10 blur-3xl"
      />

      <section className="relative w-full max-w-6xl overflow-hidden rounded-3xl border border-blanco-puro/60 bg-blanco-puro/60 shadow-2xl shadow-azul-medianoche/10 backdrop-blur-xl">
        <AdminHeader />
        <div className="px-10 py-12 sm:px-20 sm:py-16">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-azul-acero">
              Administración
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-azul-medianoche">
              Panel principal
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {adminSections.map((section) => (
              <DashboardTile
                key={section.id}
                label={section.label}
                icon={section.icon}
              />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <PrimaryActionButton label="Iniciar inspección" />
          </div>
        </div>
      </section>
    </main>
  )
}

export default AdminHome
