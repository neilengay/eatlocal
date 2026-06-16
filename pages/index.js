import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Head from 'next/head'
import VendorCard from '../components/VendorCard'
import VendorDetail from '../components/VendorDetail'
import { supabase } from '../lib/supabase'

// Load map client-side only (Leaflet doesn't work with SSR)
const Map = dynamic(() => import('../components/Map'), { ssr: false })

const FILTERS = ['All', 'Open now', 'Bánh mì', 'Noodles', 'Rice', 'Breakfast', 'Lunch']

export default function Home() {
  const [vendors, setVendors] = useState([])
  const [filtered, setFiltered] = useState([])
  const [selectedVendor, setSelectedVendor] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')
  const [view, setView] = useState('map') // 'map' or 'list'
  const [loading, setLoading] = useState(true)

  // Fetch vendors from Supabase
  useEffect(() => {
    async function fetchVendors() {
      const { data, error } = await supabase
        .from('vendors')
        .select('*')
        .eq('city', 'Da Nang')
        .order('is_top_pick', { ascending: false })

      if (error) {
        console.error('Error fetching vendors:', error)
        // Fall back to empty state
        setVendors([])
        setFiltered([])
      } else {
        setVendors(data || [])
        setFiltered(data || [])
      }
      setLoading(false)
    }
    fetchVendors()
  }, [])

  // Apply filters
  useEffect(() => {
    if (activeFilter === 'All') {
      setFiltered(vendors)
      return
    }
    const f = activeFilter.toLowerCase()
    setFiltered(vendors.filter(v => {
      if (f === 'open now') {
        const h = new Date().getHours()
        return h >= 6 && h < 14
      }
      return (
        v.dish?.toLowerCase().includes(f) ||
        v.tags?.some(t => t.toLowerCase().includes(f))
      )
    }))
  }, [activeFilter, vendors])

  const isOpen = (v) => {
    const h = new Date().getHours()
    return h >= 6 && h < 14
  }

  return (
    <>
      <Head>
        <title>Eat Like A Local — Da Nang</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </Head>

      <div className="fixed inset-0 bg-void flex flex-col overflow-hidden">

        {/* ── TOP BAR ── */}
        <div className="relative z-30 px-4 pt-12 pb-3 flex flex-col gap-2.5
          bg-gradient-to-b from-void via-void/95 to-transparent">

          {/* Logo + location row */}
          <div className="flex items-center gap-2.5">
            {/* Logo mark */}
            <div className="flex-shrink-0">
              <div className="text-[10px] font-black text-rice leading-none tracking-tight">EAT</div>
              <div className="text-[6px] text-orange tracking-[0.2em] leading-none">LIKE A</div>
              <div className="text-[10px] font-black text-orange leading-none tracking-tight">LOCAL</div>
            </div>

            {/* Location chip */}
            <div className="flex-1 bg-charcoal/90 backdrop-blur border border-[#2a2a2a]
              rounded-full px-3 py-2 flex items-center gap-2">
              <div className="w-2 h-2 bg-orange rounded-full flex-shrink-0" />
              <span className="text-rice text-xs font-medium flex-1">Hải Châu, Da Nang</span>
              <span className="text-[#555] text-[10px]">▾</span>
            </div>

            {/* View toggle */}
            <div className="flex bg-charcoal border border-[#2a2a2a] rounded-full overflow-hidden">
              <button
                onClick={() => setView('map')}
                className={`px-3 py-1.5 text-[10px] font-medium transition-colors
                  ${view === 'map' ? 'bg-orange text-white' : 'text-[#666]'}`}>
                Map
              </button>
              <button
                onClick={() => setView('list')}
                className={`px-3 py-1.5 text-[10px] font-medium transition-colors
                  ${view === 'list' ? 'bg-orange text-white' : 'text-[#666]'}`}>
                List
              </button>
            </div>
          </div>

          {/* Filter chips */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] border transition-colors
                  ${activeFilter === f
                    ? 'bg-orange border-orange text-white font-medium'
                    : 'bg-charcoal/80 border-[#2a2a2a] text-[#666]'
                  }`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* ── MAP VIEW ── */}
        {view === 'map' && (
          <div className="flex-1 relative">
            <Map
              vendors={filtered}
              onVendorClick={setSelectedVendor}
              selectedVendor={selectedVendor}
            />

            {/* Bottom sheet */}
            <div className="absolute bottom-0 left-0 right-0 z-20">
              <div className="bg-[#161310] rounded-t-3xl border-t border-[#2a2a2a] pt-3 pb-4">
                <div className="w-9 h-1 bg-[#333] rounded-full mx-auto mb-3" />

                <div className="flex items-baseline gap-2 px-4 mb-3">
                  <span className="text-rice text-sm font-semibold">
                    {loading ? 'Loading...' : `${filtered.length} spots near you`}
                  </span>
                  <span className="text-orange text-xs font-medium">● Open now</span>
                </div>

                {/* Horizontal scroll cards */}
                <div className="flex gap-3 px-4 overflow-x-auto no-scrollbar">
                  {loading ? (
                    // Skeleton cards
                    [1,2,3].map(i => (
                      <div key={i} className="flex-shrink-0 w-52 h-40 bg-charcoal rounded-2xl animate-pulse" />
                    ))
                  ) : filtered.length === 0 ? (
                    <div className="text-[#555] text-sm py-4">No vendors match this filter.</div>
                  ) : (
                    filtered.map(vendor => (
                      <VendorCard
                        key={vendor.id}
                        vendor={vendor}
                        onClick={setSelectedVendor}
                        featured={vendor.is_top_pick}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── LIST VIEW ── */}
        {view === 'list' && (
          <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-24">
            <div className="pt-2 pb-4">
              <h1 className="font-serif text-2xl font-bold text-rice leading-tight mb-1">
                Near you <span className="text-orange">now</span>
              </h1>
              <p className="text-xs text-[#555]">
                Hải Châu · {filtered.length} spots · {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            {loading ? (
              <div className="flex flex-col gap-3">
                {[1,2,3].map(i => (
                  <div key={i} className="h-24 bg-charcoal rounded-2xl animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filtered.map((vendor, idx) => (
                  <button
                    key={vendor.id}
                    onClick={() => setSelectedVendor(vendor)}
                    className="w-full flex h-24 bg-charcoal rounded-2xl overflow-hidden text-left
                      border border-[#2a2a2a] active:scale-[0.99] transition-transform
                      hover:border-orange/30"
                  >
                    {/* Image */}
                    <div className="w-24 flex-shrink-0 relative"
                      style={{ background: 'radial-gradient(ellipse 40px 30px at 45% 55%, #8B4A1A 22%, transparent 60%), linear-gradient(155deg, #2A1A08, #1E1208)' }} />

                    {/* Body */}
                    <div className="flex-1 px-3 py-2.5 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-rice text-sm font-semibold leading-snug">{vendor.name}</div>
                          <div className="text-[10px] text-[#555] mt-0.5">{vendor.dish} · {vendor.address.split(',')[0]}</div>
                        </div>
                        {vendor.is_top_pick && (
                          <span className="flex-shrink-0 text-[8px] bg-orange/15 text-orange
                            px-2 py-0.5 rounded-md font-bold uppercase tracking-wide">
                            Top Pick
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-medium ${isOpen(vendor) ? 'text-green-400' : 'text-[#555]'}`}>
                          {isOpen(vendor) ? '● Open' : '○ Closed'}
                        </span>
                        <span className="text-[10px] text-[#555]">{vendor.price_range}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── BOTTOM NAV ── */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-void border-t border-[#1a1a1a]
          flex items-center justify-around px-2 pb-1 z-30">
          {[
            { icon: '☰', label: 'Discover', active: view === 'list', action: () => setView('list') },
            { icon: '◉', label: 'Map', active: view === 'map', action: () => setView('map') },
            { icon: '♡', label: 'Saved', active: false, action: () => {} },
            { icon: '◯', label: 'Profile', active: false, action: () => {} },
          ].map(({ icon, label, active, action }) => (
            <button key={label} onClick={action}
              className="flex flex-col items-center gap-1 flex-1 py-1">
              <span className={`text-lg ${active ? 'text-orange' : 'text-[#444]'}`}>{icon}</span>
              <span className={`text-[9px] ${active ? 'text-orange' : 'text-[#444]'}`}>{label}</span>
            </button>
          ))}
        </div>

      </div>

      {/* ── VENDOR DETAIL PANEL ── */}
      {selectedVendor && (
        <VendorDetail
          vendor={selectedVendor}
          onClose={() => setSelectedVendor(null)}
        />
      )}
    </>
  )
}
