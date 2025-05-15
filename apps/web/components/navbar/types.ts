export interface NavItem {
  title: string
  href: string
  description?: string
  disabled?: boolean
  external?: boolean
  icon?: string
  label?: string
}

export interface NavSection {
  title: string
  items: NavItem[]
}

export interface NavbarProps {
  items?: NavItem[]
  children?: React.ReactNode
  scroll?: boolean
} 