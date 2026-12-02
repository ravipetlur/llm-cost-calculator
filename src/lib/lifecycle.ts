import type { ModelBase } from '../types'

/** Today's date as YYYY-MM-DD in the viewer's local time zone. */
export function localToday(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** A model stays selectable until its announced shutdown date, then disappears
 *  even if the catalog has not been refreshed yet. */
export function isAvailable(m: Pick<ModelBase, 'retiresOn'>, on: string = localToday()): boolean {
  return !m.retiresOn || m.retiresOn > on
}
