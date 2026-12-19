import Leaflet from 'leaflet'
import { describe, expect, it } from 'vitest'
import { bringNear, fillZoom, loopWorld, nearestLng } from './worldLoop'

const sized = (width: number, height: number) => {
  const el = document.createElement('div')
  Object.defineProperty(el, 'clientWidth', { value: width })
  Object.defineProperty(el, 'clientHeight', { value: height })
  return el
}

describe('a world that loops', () => {
  it('finds the copy of a place nearest to the view', () => {
    expect(nearestLng(39.8, 39.5)).toBe(39.8)
    expect(nearestLng(39.8, 400)).toBeCloseTo(399.8)
    expect(nearestLng(39.8, -700)).toBeCloseTo(-680.2)
    // The Americas, seen from just east of Asia
    expect(nearestLng(-80, 170)).toBe(280)
  })

  it('never lets two copies of the world fit on the screen', () => {
    for (const [w, h] of [[375, 700], [768, 1024], [1280, 827], [1920, 1080], [2560, 1300], [3840, 2160]] as [number, number][]) {
      expect(256 * 2 ** fillZoom(w, h), `${w}x${h}`).toBeGreaterThanOrEqual(Math.max(w, h))
    }
    expect(fillZoom(0, 0)).toBe(0)
  })

  it('moves pins, areas and whole routes, and only when needed', () => {
    const pin = Leaflet.marker([21.4, 39.8])
    const area = Leaflet.circle([26.8, 38], { radius: 90000 })
    const route = Leaflet.polyline([[21.4, 39.8], [24.5, 39.6]])
    const group = Leaflet.layerGroup([pin, area, route])
    bringNear(group, 30)
    expect(pin.getLatLng().lng).toBe(39.8)
    bringNear(group, 390)
    expect(pin.getLatLng().lng).toBeCloseTo(399.8)
    expect(area.getLatLng().lng).toBeCloseTo(398)
    expect((route.getLatLngs() as L.LatLng[]).map((p) => Math.round(p.lng * 10) / 10)).toEqual([399.8, 399.6])
    bringNear(group, 0)
    expect(pin.getLatLng().lng).toBeCloseTo(39.8)
  })

  it('brings everything along when the map slides around the world, and stops at the poles', () => {
    const map = Leaflet.map(sized(1280, 800), { center: [27, 39.5], zoom: 3, minZoom: 2, zoomAnimation: false, fadeAnimation: false })
    const pins = Leaflet.layerGroup([Leaflet.marker([21.4, 39.8]), Leaflet.marker([35.6, -77])]).addTo(map)
    loopWorld(map, 2, () => [pins])
    expect(map.getMinZoom()).toBe(3)
    for (let i = 0; i < 12; i++) {
      map.panBy([700, 0], { animate: false })
      const centre = map.getCenter().lng
      pins.eachLayer((l) => expect(Math.abs((l as L.Marker).getLatLng().lng - centre)).toBeLessThanOrEqual(180))
    }
    const before = map.getCenter().lng
    expect(before).toBeGreaterThan(1000)
    // Going to Makkah goes to the Makkah in view
    map.setView([21.4, 39.8], 5, { animate: false })
    expect(Math.abs(map.getCenter().lng - before)).toBeLessThanOrEqual(181)
    expect(map.getCenter().lat).toBeCloseTo(21.4, 0)
    map.setView([89, 39.8], 3, { animate: false })
    expect(map.getBounds().getNorth()).toBeLessThan(85.2)
    map.remove()
  })
})
