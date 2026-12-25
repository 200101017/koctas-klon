export interface NavLink {
  label: string
  to: string
  bold?: boolean
  icon?: string
  color?: string
}

export interface NavGroup {
  title: string
  links: NavLink[]
}
