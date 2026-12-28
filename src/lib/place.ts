// The address is right more often than the city column: Vidalia businesses were imported as Natchez.
export function placeOf(b: { address?: string | null; city?: string | null; state?: string | null }) {
  const m = b.address?.match(/,\s*([A-Za-z .'-]+),\s*(MS|LA)\b/)
  return { city: m?.[1].trim() || b.city || 'Natchez', state: m?.[2] || b.state || 'MS' }
}
