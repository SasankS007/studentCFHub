import type { ComponentType, SVGProps } from 'react'
import {
  HomeIcon,
  BuildingIcon,
  MapIcon,
  SparkIcon,
  ListIcon,
  InfoIcon,
} from './icons'

export interface NavItem {
  to: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  /** Features flagged as "coming soon" / reach features. */
  preview?: boolean
}

export const navItems: NavItem[] = [
  { to: '/', label: 'Home', icon: HomeIcon },
  { to: '/companies', label: 'Companies', icon: BuildingIcon },
  { to: '/map', label: 'Booth Map', icon: MapIcon },
  { to: '/resume', label: 'Resume Match', icon: SparkIcon, preview: true },
  { to: '/lists', label: 'My Lists', icon: ListIcon, preview: true },
  { to: '/info', label: 'Student Info', icon: InfoIcon },
]
