'use client'

import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import type { Postcard } from '@/types'

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!

function interpolateAlong(
  from: [number, number], to: [number, number], fraction: number
): [number, number] {
  return [
    from[0] + (to[0] - from[0]) * fraction,
    from[1] + (to[1] - from[1]) * fraction,
  ]
}

// NOTE: Uses linear lat/lng interpolation. For v1 this is visually acceptable.
// Post-launch: replace with turf.js greatCircle() for true spherical arcs.
function greatCirclePoints(from: [number, number], to: [number, number], steps = 100): number[][] {
  const points: number[][] = []
  for (let i = 0; i <= steps; i++) {
    points.push(interpolateAlong(from, to, i / steps))
  }
  return points
}

interface JourneyMapProps {
  postcard: Postcard
}

export function JourneyMap({ postcard }: JourneyMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)

  const origin: [number, number] = [postcard.sender_lng, postcard.sender_lat]
  const dest: [number, number] = [postcard.recipient_lng!, postcard.recipient_lat!]

  const sentAt = new Date(postcard.sent_at).getTime()
  const deliverAt = new Date(postcard.deliver_at).getTime()
  const now = Date.now()
  const fraction = Math.min(1, Math.max(0, (now - sentAt) / (deliverAt - sentAt)))

  useEffect(() => {
    if (!mapContainer.current || map.current) return

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: interpolateAlong(origin, dest, 0.5),
      zoom: 2,
      interactive: false,
    })

    map.current.on('load', () => {
      const m = map.current!
      const arcPoints = greatCirclePoints(origin, dest)

      // Full dashed arc
      m.addSource('arc', {
        type: 'geojson',
        data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: arcPoints } },
      })
      m.addLayer({ id: 'arc', type: 'line', source: 'arc',
        paint: { 'line-color': '#f5a623', 'line-width': 2, 'line-dasharray': [3, 2], 'line-opacity': 0.6 }
      })

      // Completed portion
      const completedPoints = greatCirclePoints(origin, dest, Math.floor(fraction * 100))
      m.addSource('arc-done', {
        type: 'geojson',
        data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: completedPoints } },
      })
      m.addLayer({ id: 'arc-done', type: 'line', source: 'arc-done',
        paint: { 'line-color': '#ffd166', 'line-width': 2.5 }
      })

      // Origin marker
      new mapboxgl.Marker({ color: '#f5a623' }).setLngLat(origin).addTo(m)
      // Destination marker
      new mapboxgl.Marker({ color: '#7ec8e3' }).setLngLat(dest).addTo(m)

      // Postcard marker at current position
      const currentPos = interpolateAlong(origin, dest, fraction)
      const el = document.createElement('div')
      el.innerHTML = '✉️'
      el.style.fontSize = '24px'
      new mapboxgl.Marker({ element: el }).setLngLat(currentPos as [number, number]).addTo(m)
    })

    return () => { map.current?.remove(); map.current = null }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div ref={mapContainer} className="w-full h-72 rounded-t-xl" />
}
