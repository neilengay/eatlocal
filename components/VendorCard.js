export default function VendorCard({ vendor, onClick, featured }) {
  const isOpen = () => {
    const now = new Date()
    const hour = now.getHours()
    // Simple open check — can be made smarter later
    return hour >= 6 && hour < 14
  }

  return (
    <div
      onClick={() => onClick(vendor)}
      className={`flex-shrink-0 w-52 bg-charcoal rounded-2xl overflow-hidden cursor-pointer
        transition-transform hover:scale-[1.02] active:scale-[0.98]
        ${featured ? 'border border-orange shadow-[0_0_0_1px_rgba(212,98,26,0.3)]' : 'border border-[#2a2a2a]'}`}
    >
      {/* Image area */}
      <div className="w-full h-28 relative bg-dark2">
        {/* Gradient food photo simulation */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2A1A08] via-[#3A2810] to-[#1E1208]" />
        <div className="absolute inset-0 opacity-60"
          style={{ background: 'radial-gradient(ellipse 60px 40px at 45% 60%, #8B4A1A 20%, transparent 65%)' }} />

        {/* Overlay gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-charcoal to-transparent" />

        {/* Tags */}
        {featured && (
          <span className="absolute top-2 left-2 bg-orange text-white text-[9px] font-bold
            px-2 py-0.5 rounded-lg tracking-wide uppercase">
            Local Pick
          </span>
        )}
        <span className="absolute top-2 right-2 bg-black/70 backdrop-blur text-[#888]
          text-[9px] px-2 py-0.5 rounded-lg">
          {vendor.neighbourhood}
        </span>
      </div>

      {/* Body */}
      <div className="p-3">
        <div className="font-semibold text-rice text-sm leading-snug mb-0.5">{vendor.name}</div>
        <div className="text-[10px] text-[#666] mb-2">{vendor.dish} · {vendor.address.split(',')[0]}</div>
        <div className="flex items-center justify-between">
          <span className={`text-[10px] font-medium ${isOpen() ? 'text-green-400' : 'text-[#666]'}`}>
            {isOpen() ? '● Open' : '○ Closed'} · {vendor.hours.split('–')[0].trim()}
          </span>
          <span className="text-[9px] bg-orange/10 text-orange px-2 py-0.5 rounded-md">
            {vendor.dish}
          </span>
        </div>
      </div>
    </div>
  )
}
