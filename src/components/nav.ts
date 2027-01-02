export interface NavItem {
  to: string
  label: string
}

export const navItems: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/info', label: 'Student Info' },
  { to: '/companies', label: 'Companies' },
  { to: '/map', label: 'Booth Map' },
  { to: '/resume', label: 'Resume Match' },
  { to: '/lists', label: 'My Lists' },
]
