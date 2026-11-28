import ArrowRightIcon from './icons/ArrowRightIcon.tsx'

type PrimaryActionButtonProps = {
  label: string
  onClick?: () => void
}

function PrimaryActionButton({ label, onClick }: PrimaryActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-w-64 items-center justify-center gap-3 rounded-xl bg-rojo-carmesi px-12 py-4 text-lg font-semibold text-blanco-puro shadow-lg shadow-rojo-carmesi/25 transition-all hover:bg-rojo-oscuro hover:shadow-rojo-oscuro/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rojo-oscuro"
    >
      <span>{label}</span>
      <ArrowRightIcon className="h-6 w-6 transition-transform group-hover:translate-x-0.5" />
    </button>
  )
}

export default PrimaryActionButton
