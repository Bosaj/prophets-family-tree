import type { LatLngExpression, Layer, LayerGroup, Map as LeafletMap, Marker, Polyline } from 'leaflet'

/**
 * One world that loops. Leaflet repeats the tiles for ever when the map slides sideways, but draws each marker once,
 * so the next copies of the world looked empty. Here every marker, area and route moves to the copy in view, and the
 * map cannot zoom out far enough to show two copies at once.
 */

/** The same longitude, on the copy of the world nearest to the centre of the view. */
export const nearestLng = (lng: number, centre: number) => lng + 360 * Math.round((centre - lng) / 360)

/** The lowest zoom at which one world fills a view of this size (the world is 256 pixels wide at zoom 0). */
export const fillZoom = (width: number, height: number) => Math.max(0, Math.ceil(Math.log2(Math.max(width, height, 1) / 256)))

/** Moves what a group draws to the copy of the world in view. Nothing happens for what is already there. */
export function bringNear(group: Layer | undefined, centre: number) {
  if (!group || !('eachLayer' in group)) return
  ;(group as LayerGroup).eachLayer((layer) => {
    if ('getLatLngs' in layer) {
      // A route moves as a whole, by its middle
      const line = layer as Polyline
      const middle = line.getBounds().getCenter().lng
      const shift = nearestLng(middle, centre) - middle
      if (shift) line.setLatLngs((line.getLatLngs() as { lat: number; lng: number }[]).map((p) => [p.lat, p.lng + shift] as [number, number]))
    } else if ('getLatLng' in layer) {
      const pin = layer as Marker
      const { lat, lng } = pin.getLatLng()
      const near = nearestLng(lng, centre)
      if (near !== lng) pin.setLatLng([lat, near])
    }
  })
}

export function loopWorld(map: LeafletMap, lowestZoom: number, groups: () => (Layer | undefined)[]) {
  const fill = () => {
    const { x, y } = map.getSize()
    const zoom = Math.max(lowestZoom, fillZoom(x, y))
    if (zoom !== map.getMinZoom()) map.setMinZoom(zoom)
  }
  fill()
  map.on('resize', fill)
  map.on('move', () => {
    const centre = map.getCenter().lng
    for (const group of groups()) bringNear(group, centre)
  })

  // Sideways the world has no end; above and below it stops at the edge of the tiles
  map.setMaxBounds([[-85.05, -Infinity], [85.05, Infinity]])

  // Going to a place takes the short way, not back across every copy already passed
  const near = (to: LatLngExpression): [number, number] => {
    const [lat, lng] = Array.isArray(to) ? to : [to.lat, to.lng]
    return [lat, nearestLng(lng, map.getCenter().lng)]
  }
  const setView = map.setView.bind(map)
  const flyTo = map.flyTo.bind(map)
  map.setView = (to, zoom, options) => setView(near(to), zoom, options)
  map.flyTo = (to, zoom, options) => flyTo(near(to), zoom, options)
}
