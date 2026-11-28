import type { AdminSectionIcon } from '../data/adminSections.ts'
import SectionIcon from './icons/SectionIcon.tsx'

type DashboardTileProps = {
  label: string
  icon: AdminSectionIcon
  onClick?: () => void
}

function DashboardTile({ label, icon, onClick }: DashboardTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-36 flex-col items-center justify-center gap-4 rounded-2xl border border-blanco-puro/70 bg-blanco-puro/50 px-8 py-6 text-center shadow-sm shadow-azul-medianoche/5 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-azul-acero/40 hover:bg-blanco-puro/80 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rojo-carmesi"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-azul-acero/10 text-azul-acero transition-colors group-hover:bg-rojo-carmesi/10 group-hover:text-rojo-carmesi">
        <SectionIcon name={icon} className="h-7 w-7" />
      </span>
      <span className="text-lg font-semibold text-azul-medianoche">{label}</span>
    </button>
  )
}

export default DashboardTile
