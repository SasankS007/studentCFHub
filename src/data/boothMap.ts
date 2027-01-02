/**
 * Booth Map source of truth.
 *
 * The Booth Map page reads everything it draws from this module:
 * - `floorPlan` — optional background image, plus the labels used on the placeholder drawing
 * - `booths` — slot positions and the company assigned to each booth
 *
 * The current values are obvious placeholders. They are not a real Texas A&M
 * career fair floor plan and they are not real company booth assignments.
 *
 * Swap in the real floor plan later:
 * 1. Put the image in `public/maps/` (create that folder if needed).
 * 2. Set `floorPlan.imageSrc` to the public path, for example `/maps/floor-plan.png`.
 * 3. Update each booth's `x`, `y`, `width`, and `height` so the slots sit on the
 *    real booths. Values are percentages of the map area (0–100).
 * 4. Set `floorPlan.isPlaceholder` to `false` once the real drawing or image is in place.
 *
 * Swap in the real booth assignments later:
 * 1. Replace each booth `id` / `label` with the official booth number.
 * 2. Set `companyName` to the assigned employer, or `null` if the booth is empty.
 * 3. Optionally set `companyId` to a matching id from `src/data/companies.ts`
 *    so the side panel can link to that company profile.
 * 4. Add, remove, or reposition booths in this array. The page does not hard-code booths.
 */

export const placeholderNotice =
  'The floor plan and booth assignments on this page are placeholders. They will be replaced when the real floor plan and booth list are provided.'

export interface FloorPlan {
  /**
   * Public URL of the floor plan image, or `null` to use the built-in
   * placeholder drawing. An SVG or PNG both work.
   */
  imageSrc: string | null
  imageAlt: string
  /** Width divided by height for the map canvas. */
  aspectRatio: number
  /** When true, the page shows the placeholder banner and drawing labels. */
  isPlaceholder: boolean
}

export interface Booth {
  id: string
  label: string
  /** Left edge as a percentage of the map canvas (0–100). */
  x: number
  /** Top edge as a percentage of the map canvas (0–100). */
  y: number
  /** Width as a percentage of the map canvas (0–100). */
  width: number
  /** Height as a percentage of the map canvas (0–100). */
  height: number
  /** Employer assigned to this booth. `null` means unassigned. */
  companyName: string | null
  /**
   * Optional id from `src/data/companies.ts`. Leave `null` while assignments
   * are placeholders.
   */
  companyId: string | null
}

export const floorPlan: FloorPlan = {
  imageSrc: null,
  imageAlt: 'Placeholder career fair floor plan',
  aspectRatio: 16 / 10,
  isPlaceholder: true,
}

/**
 * Placeholder booth slots in a simple hall grid.
 * Positions are percentages of the map canvas, not real floor measurements.
 */
export const booths: Booth[] = [
  { id: 'P-01', label: 'P-01', x: 8, y: 8, width: 16, height: 13, companyName: 'Placeholder Company A', companyId: null },
  { id: 'P-02', label: 'P-02', x: 26, y: 8, width: 16, height: 13, companyName: 'Placeholder Company B', companyId: null },
  { id: 'P-03', label: 'P-03', x: 58, y: 8, width: 16, height: 13, companyName: 'Placeholder Company C', companyId: null },
  { id: 'P-04', label: 'P-04', x: 76, y: 8, width: 16, height: 13, companyName: null, companyId: null },

  { id: 'P-05', label: 'P-05', x: 8, y: 23, width: 16, height: 13, companyName: 'Placeholder Company D', companyId: null },
  { id: 'P-06', label: 'P-06', x: 26, y: 23, width: 16, height: 13, companyName: null, companyId: null },
  { id: 'P-07', label: 'P-07', x: 58, y: 23, width: 16, height: 13, companyName: 'Placeholder Company E', companyId: null },
  { id: 'P-08', label: 'P-08', x: 76, y: 23, width: 16, height: 13, companyName: 'Placeholder Company F', companyId: null },

  { id: 'P-09', label: 'P-09', x: 8, y: 50, width: 16, height: 13, companyName: 'Placeholder Company G', companyId: null },
  { id: 'P-10', label: 'P-10', x: 26, y: 50, width: 16, height: 13, companyName: 'Placeholder Company H', companyId: null },
  { id: 'P-11', label: 'P-11', x: 58, y: 50, width: 16, height: 13, companyName: null, companyId: null },
  { id: 'P-12', label: 'P-12', x: 76, y: 50, width: 16, height: 13, companyName: 'Placeholder Company I', companyId: null },

  { id: 'P-13', label: 'P-13', x: 8, y: 65, width: 16, height: 13, companyName: null, companyId: null },
  { id: 'P-14', label: 'P-14', x: 26, y: 65, width: 16, height: 13, companyName: 'Placeholder Company J', companyId: null },
  { id: 'P-15', label: 'P-15', x: 58, y: 65, width: 16, height: 13, companyName: 'Placeholder Company K', companyId: null },
  { id: 'P-16', label: 'P-16', x: 76, y: 65, width: 16, height: 13, companyName: 'Placeholder Company L', companyId: null },
]
