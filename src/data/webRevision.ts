// Content revisions are independent of build time and underlying document dates.
const revisions: Record<string, string> = {
  '/products/geocell': '2026-12-26',
  '/products/geocell/specifications': '2026-12-26',
  '/products/geocell/road-base': '2026-12-26',
  '/products/geocell/calculator': '2026-12-25',
  '/products/concrete-blanket': '2026-12-25',
  '/cases': '2026-12-25',
}

export function webRevisionFor(path: string) {
  const date = revisions[path]
  if (!date) throw new Error('Missing web revision for ' + path)
  return date
}
