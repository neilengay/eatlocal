import { useEffect } from 'react'

export default function VendorDetail({ vendor, onClose }) {
  // Close on escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!vendor) return null

  const isOpen = () => {
    const hour = new Date().getHours()
    return hour >= 6 && hour < 14
  }

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${vendor.lat},${vendor.lng}`

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0D0D0D] rounded-t-3xl
        border-t border-[#2a2a2a] max-h-[90vh] overflow-y-auto no-scrollbar
        animate-[slideUp_0.3s_ease-out]"
        style={{ animation: 'slideUp 0.25s ease-out' }}
      >
        <style>{`
          @keyframes slideUp {
            from { transform: translateY(100%); }
            to { transform: translateY(0); }
          }
        `}</style>

        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-[#333] rounded-full" />
        </div>

        {/* Hero image */}
        <div className="mx-4 mt-2 h-44 rounded-2xl overflow-hidden relative bg-dark2">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A1A08] via-[#3A2810] to-[#1E1208]" />
          <div className="absolute inset-0 opacity-70"
            style={{ background: 'radial-gradient(ellipse 80px 55px at 40% 60%, #8B4A1A 18%, transparent 60%), radial-gradient(ellipse 50px 35px at 65% 45%, #5A8A3A 18%, transparent 55%)' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-black/30" />

          {/* Back button */}
          <button onClick={onClose}
            className="absolute top-3 left-3 w-8 h-8 bg-black/60 backdrop-blur rounded-full
              flex items-center justify-center text-rice text-sm border border-white/10">
            ←
          </button>

          {/* Badge */}
          {vendor.is_top_pick && (
            <span className="absolute bottom-3 left-3 bg-orange text-white text-[10px]
              font-bold px-3 py-1 rounded-lg tracking-wide uppercase">
              Local Pick
            </span>
          )}

          {/* Since */}
          <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur text-[#888]
            text-[10px] px-2 py-1 rounded-lg">
            Since {vendor.since}
          </span>
        </div>

        {/* Content */}
        <div className="px-4 pt-4 pb-8">

          {/* Name */}
          <h2 className="font-serif text-2xl font-bold text-rice leading-tight mb-1">
            {vendor.name}
          </h2>
          <p className="text-sm text-[#666] mb-3">{vendor.address} · Da Nang</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-[10px] bg-orange/12 text-orange px-2.5 py-1 rounded-lg border border-orange/20">
              {vendor.dish}
            </span>
            {vendor.tags?.map(tag => (
              <span key={tag} className="text-[10px] bg-charcoal text-[#C8B898] px-2.5 py-1 rounded-lg border border-[#2a2a2a]">
                {tag}
              </span>
            ))}
          </div>

          {/* Info row */}
          <div className="grid grid-cols-4 bg-charcoal rounded-2xl border border-[#2a2a2a] mb-4 overflow-hidden">
            {[
              { val: isOpen() ? 'Open' : 'Closed', label: 'Status', green: isOpen() },
              { val: vendor.hours.split('–')[0].trim(), label: 'Opens' },
              { val: vendor.price_range?.split('–')[0]?.trim() || '—', label: 'From' },
              { val: vendor.cash_only ? 'Cash' : 'Card OK', label: 'Payment' },
            ].map(({ val, label, green }, i) => (
              <div key={label} className={`py-3 text-center ${i < 3 ? 'border-r border-[#2a2a2a]' : ''}`}>
                <div className={`text-xs font-semibold mb-0.5 ${green ? 'text-green-400' : 'text-rice'}`}>{val}</div>
                <div className="text-[9px] text-[#555] uppercase tracking-wide">{label}</div>
              </div>
            ))}
          </div>

          {/* Insider tip */}
          <div className="bg-[#1A1208] rounded-2xl border border-orange/20 border-l-[3px] border-l-orange p-4 mb-4">
            <div className="text-[9px] font-bold text-orange tracking-[0.15em] uppercase mb-2">
              Insider Tip
            </div>
            <p className="text-sm text-[#C8B898] leading-relaxed">{vendor.insider_tip}</p>
          </div>

          {/* Must order */}
          {vendor.must_order?.length > 0 && (
            <div className="mb-4">
              <div className="text-[10px] font-semibold text-[#666] uppercase tracking-wider mb-3">
                Must Order
              </div>
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {vendor.must_order.map(dish => (
                  <div key={dish} className="flex-shrink-0 bg-charcoal border border-[#2a2a2a] rounded-xl overflow-hidden">
                    <div className="h-14 w-28 bg-gradient-to-br from-[#2A1A08] to-[#1E1208]"
                      style={{ background: 'radial-gradient(ellipse 35px 25px at 50% 55%, #C8781A 22%, transparent 60%), linear-gradient(155deg, #1E1408, #2A1C0C)' }} />
                    <div className="px-2.5 py-2">
                      <div className="text-[10px] font-semibold text-[#E8D0A8] leading-tight">{dish}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTAs */}
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full bg-orange text-white
              font-semibold text-sm py-3.5 rounded-2xl mb-2.5 active:opacity-90">
            <span>↗</span> Get Directions
          </a>

          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: vendor.name, text: `${vendor.dish} at ${vendor.name} — ${vendor.address}`, url: window.location.href })
              }
            }}
            className="flex items-center justify-center gap-2 w-full bg-charcoal text-[#888]
              text-sm py-3.5 rounded-2xl border border-[#2a2a2a] active:opacity-90">
            <span>↑</span> Share with a friend
          </button>
        </div>
      </div>
    </>
  )
}
