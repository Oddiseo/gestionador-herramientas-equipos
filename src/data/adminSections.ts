export type AdminSectionIcon =
  | 'usuarios'
  | 'inspecciones'
  | 'herramientas'
  | 'consultas'
  | 'empresas'
  | 'aprobaciones'

export type AdminSection = {
  id: string
  label: string
  icon: AdminSectionIcon
}

export const adminSections: AdminSection[] = [
  { id: 'usuarios', label: 'Usuarios', icon: 'usuarios' },
  { id: 'inspecciones', label: 'Inspecciones', icon: 'inspecciones' },
  { id: 'herramientas', label: 'Herramientas', icon: 'herramientas' },
  { id: 'consultas', label: 'Consultas', icon: 'consultas' },
  { id: 'empresas', label: 'Empresas', icon: 'empresas' },
  { id: 'aprobaciones', label: 'Aprobaciones', icon: 'aprobaciones' },
]
