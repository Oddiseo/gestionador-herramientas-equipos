import UserIcon from './icons/UserIcon.tsx'

function AdminHeader() {
  return (
    <header className="flex items-center justify-end border-b border-blanco-puro/50 bg-blanco-puro/30 px-8 py-4">
      <button
        type="button"
        aria-label="Perfil de usuario"
        className="rounded-full bg-azul-medianoche/5 p-2 text-azul-medianoche ring-1 ring-gris-tecnico transition-colors hover:text-azul-acero hover:ring-azul-acero/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rojo-carmesi"
      >
        <UserIcon className="h-9 w-9" />
      </button>
    </header>
  )
}

export default AdminHeader
