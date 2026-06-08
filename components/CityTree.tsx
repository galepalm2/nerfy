"use client"

type Props = {
  count: number
  cityName: string
  isSelected?: boolean
  onClick?: () => void
}

// Tree grows visually based on how many businesses are in the city
export default function CityTree({ count, cityName, isSelected, onClick }: Props) {
  const size = Math.min(10 + count * 4, 48)
  const rings = Math.min(Math.floor(count / 3) + 1, 4)

  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1 group cursor-pointer"
      title={`${cityName} — ${count} businesses`}
    >
      <div className="relative" style={{ width: size + 16, height: size + 16 }}>
        {/* Pulse ring when selected */}
        {isSelected && (
          <span className="absolute inset-0 rounded-full bg-green-400 opacity-30 animate-ping" />
        )}
        {/* Community rings — more rings = more businesses */}
        {Array.from({ length: rings }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full border border-green-400 opacity-20"
            style={{
              inset: -i * 5,
            }}
          />
        ))}
        {/* Tree emoji scales with count */}
        <span
          className="absolute inset-0 flex items-center justify-center select-none"
          style={{ fontSize: size / 2 }}
        >
          🌳
        </span>
      </div>
      <span
        className={`text-xs font-semibold tracking-wide ${
          isSelected ? "text-green-400" : "text-green-300 group-hover:text-green-200"
        }`}
      >
        {cityName}
      </span>
      <span className="text-xs text-zinc-500">{count} spots</span>
    </button>
  )
}
