import type { ComponentType, SVGProps } from 'react'
import type { FactIcon } from '../../data/studentInfo'
import {
  BusIcon,
  CalendarIcon,
  CameraIcon,
  ClipboardIcon,
  ClockIcon,
  PinIcon,
  ShirtIcon,
  TagIcon,
  UsersIcon,
} from '../icons'

export const factIcons: Record<FactIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  calendar: CalendarIcon,
  clock: ClockIcon,
  pin: PinIcon,
  shirt: ShirtIcon,
  clipboard: ClipboardIcon,
  tag: TagIcon,
  users: UsersIcon,
  bus: BusIcon,
  camera: CameraIcon,
}
