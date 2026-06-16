import { useEffect, useRef } from 'react'

// We load Leaflet dynamically (client-side only) because Next.js does SSR
export default function Map({ vendors, onVendorClick, selectedVendor }) {
  const mapRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef([])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (mapInstanceRef.current) return // already initialised

    // Dynamically import Leaflet
    import('leaflet').then(L => {
      // Fix default icon path issue with webpack
      delete L.Icon.Default.prototype._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      // Da Nang centre
      const map = L.map(mapRef.current, {
        center: [16.0678, 108.2208],
        zoom: 15,
        zoomControl: false,
      })

      // Dark OpenStreetMap tile layer (CartoDB Dark Matter)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap © CartoDB',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map)

      // Add zoom control to bottom right
      L.control.zoom({ position: 'bottomright' }).addTo(map)

      mapInstanceRef.current = { map, L }

      // Add markers
      addMarkers(L, map, vendors, onVendorClick, selectedVendor)
    })

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.map.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  // Update markers when vendors or selection changes
  useEffect(() => {
    if (!mapInstanceRef.current) return
    const { L, map } = mapInstanceRef.current

    // Remove old markers
    markersRef.current.forEach(m => m.remove())
    markersRef.current = []

    addMarkers(L, map, vendors, onVendorClick, selectedVendor)
  }, [vendors, selectedVendor, onVendorClick])

  function addMarkers(L, map, vendors, onClick, selected) {
    vendors.forEach(vendor => {
      const isSelected = selected?.id === vendor.id
      const isTopPick = vendor.is_top_pick

      // Custom icon using DivIcon
      const icon = L.divIcon({
        className: '',
        html: `
          <div style="
            background: ${isSelected ? '#E8A84A' : isTopPick ? '#D4621A' : '#1E1A17'};
            border: 2px solid ${isSelected ? '#E8A84A' : isTopPick ? '#D4621A' : '#444'};
            border-radius: 20px;
            padding: 4px 10px;
            font-size: 11px;
            font-weight: 600;
            color: ${isSelected ? '#0D0D0D' : '#E8E0D0'};
            white-space: nowrap;
            box-shadow: 0 4px 12px rgba(0,0,0,0.5);
            font-family: system-ui, sans-serif;
            cursor: pointer;
            transform: ${isSelected ? 'scale(1.1)' : 'scale(1)'};
            transition: all 0.2s;
          ">
            ${vendor.dish}
          </div>
        `,
        iconAnchor: [0, 0],
      })

      const marker = L.marker([vendor.lat, vendor.lng], { icon })
        .addTo(map)
        .on('click', () => onClick(vendor))

      markersRef.current.push(marker)
    })
  }

  return (
    <div
      ref={mapRef}
      className="w-full h-full"
      style={{ background: '#1A1612' }}
    />
  )
}
