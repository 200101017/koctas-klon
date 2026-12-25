export interface NavLink {
  label: string
  to: string
  bold?: boolean
  icon?: string
  color?: string
  /** Sayfa yolunda (breadcrumb) menüdekinden farklı bir ad kullanılacaksa */
  crumb?: string
}

export interface NavGroup {
  title: string
  links: NavLink[]
}
