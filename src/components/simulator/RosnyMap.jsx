import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const CENTER = [48.8707, 2.4846]
// Contour officiel de la commune (API gouv.fr, code INSEE 93064)
const CONTOUR_URL = 'https://geo.api.gouv.fr/communes/93064?fields=contour&format=geojson&geometry=contour'
// Contour approximatif de secours si l'API est injoignable
const FALLBACK = [[48.8895, 2.4905], [48.889, 2.503], [48.88, 2.512], [48.868, 2.511], [48.859, 2.504], [48.856, 2.488], [48.858, 2.472], [48.866, 2.465], [48.878, 2.466], [48.887, 2.476]]
const STYLE = { color: '#3d3a35', weight: 3.5, dashArray: '1 10', lineCap: 'round', fillColor: '#fff1cf', fillOpacity: 0.5, className: 'rosny-outline' }

export default function RosnyMap() {
  const ref = useRef(null)
  useEffect(() => {
    const map = L.map(ref.current, { zoomControl: false, scrollWheelZoom: false }).setView(CENTER, 13)
    L.control.zoom({ position: 'bottomright' }).addTo(map)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap', maxZoom: 18 }).addTo(map)
    L.marker(CENTER, { icon: L.divIcon({ className: 'rosny-pin', iconSize: [0, 0], html: '<span class="pin-pulse"></span><span class="pin-dot">🔑</span>' }), interactive: false }).addTo(map)
    map.on('click', () => map.scrollWheelZoom.enable())
    map.on('mouseout', () => map.scrollWheelZoom.disable())

    const show = (layer) => { layer.addTo(map); map.fitBounds(layer.getBounds(), { padding: [90, 90] }) }
    let cancelled = false
    fetch(CONTOUR_URL).then((r) => r.json())
      .then((geo) => { if (!cancelled) show(L.geoJSON(geo, { style: STYLE })) })
      .catch(() => { if (!cancelled) show(L.polygon(FALLBACK, STYLE)) })
    const t = setTimeout(() => map.invalidateSize(), 400)
    return () => { cancelled = true; clearTimeout(t); map.remove() }
  }, [])
  return <div ref={ref} className="rosny-map" role="region" aria-label="Carte de Rosny-sous-Bois et des communes voisines" />
}
