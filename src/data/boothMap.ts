export interface BoothZone {
  id: string
  label: string
  /** Grid position for the schematic map (column/row start, spans). */
  col: number
  row: number
  colSpan: number
  rowSpan: number
  tone: string
}

/**
 * A schematic stand-in for the real booth map that will be migrated from the
 * printed/Instagram version. Zones map loosely to industry clusters.
 */
export const boothZones: BoothZone[] = [
  { id: 'A', label: 'Aerospace & Defense', col: 1, row: 1, colSpan: 2, rowSpan: 2, tone: 'bg-blue-100 text-blue-900 border-blue-200' },
  { id: 'B', label: 'Energy & Utilities', col: 3, row: 1, colSpan: 2, rowSpan: 1, tone: 'bg-emerald-100 text-emerald-900 border-emerald-200' },
  { id: 'C', label: 'Semiconductors', col: 5, row: 1, colSpan: 2, rowSpan: 2, tone: 'bg-violet-100 text-violet-900 border-violet-200' },
  { id: 'D', label: 'Software & Data', col: 3, row: 2, colSpan: 2, rowSpan: 1, tone: 'bg-pink-100 text-pink-900 border-pink-200' },
  { id: 'E', label: 'Chemical & Process', col: 1, row: 3, colSpan: 2, rowSpan: 1, tone: 'bg-orange-100 text-orange-900 border-orange-200' },
  { id: 'F', label: 'Robotics & Automation', col: 3, row: 3, colSpan: 2, rowSpan: 2, tone: 'bg-cyan-100 text-cyan-900 border-cyan-200' },
  { id: 'G', label: 'Civil & Construction', col: 5, row: 3, colSpan: 2, rowSpan: 1, tone: 'bg-gray-100 text-gray-900 border-gray-200' },
  { id: 'H', label: 'Biomedical & Healthcare', col: 5, row: 4, colSpan: 2, rowSpan: 1, tone: 'bg-rose-100 text-rose-900 border-rose-200' },
  { id: 'ENT', label: 'Main Entrance', col: 1, row: 4, colSpan: 2, rowSpan: 1, tone: 'bg-maroon/10 text-maroon border-maroon/20' },
]
