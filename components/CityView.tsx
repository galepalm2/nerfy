"use client"

import { useState } from "react"
import { Business, City, CATEGORIES } from "@/lib/data"
import BusinessCard from "./BusinessCard"
import { MapPin, Search, ArrowLeftRight } from "lucide-react"

type Props = {
  city: City
  businesses: Business[]
  onBack: () => void
}

export default function CityView({ city, businesses, onBack }: Props) {
  const [selected, setSelected] = useState<Business | null>(null)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<string | null>(null)
  const [boycottOnly, setBoycottOnly] = useState(false)

  const filtered = businesses.filter((b) => {
    const matchSearch =
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.description.toLowerCase().includes(search.toLowerCase())
    const matchCategory = !category || b.category === category
    const matchBoycott = !boycottOnly || !!b.boycottAlternativeFor
    return matchSearch && matchCategory && matchBoycott
  })

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={onBack}
          className="text-zinc-500 hover:text-green-400 text-sm flex items-center gap-1"
        >
          ← Forest
        </button>
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌳</span>
          <div>
            <h1 className="text-white font-bold text-lg leading-none">{city.name}</h1>
            <span className="text-zinc-500 text-xs flex items-center gap-1">
              <MapPin size={10} /> {city.state} · {businesses.length} businesses
            </span>
          </div>
        </div>
      </div>

      {/* Search + filters */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-2">
          <Search size={14} className="text-zinc-500" />
          <input
            className="flex-1 bg-transparent text-white text-sm placeholder-zinc-600 outline-none"
            placeholder="Search businesses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setBoycottOnly(!boycottOnly)}
            className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-full border transition-colors ${
              boycottOnly
                ? "bg-amber-500 border-amber-500 text-black font-semibold"
                : "border-zinc-700 text-zinc-400 hover:border-amber-500 hover:text-amber-400"
            }`}
          >
            <ArrowLeftRight size={11} /> Boycott alternatives
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(category === cat ? null : cat)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                category === cat
                  ? "bg-green-500 border-green-500 text-black font-semibold"
                  : "border-zinc-700 text-zinc-500 hover:border-green-500 hover:text-green-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Business list */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1">
        {filtered.length === 0 && (
          <p className="text-zinc-600 text-sm text-center py-8">
            No businesses found. Be the first to add one.
          </p>
        )}
        {filtered.map((b) => (
          <button
            key={b.id}
            onClick={() => setSelected(b)}
            className="w-full text-left bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-green-800 rounded-xl px-4 py-3 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white font-semibold text-sm">{b.name}</p>
                <p className="text-zinc-500 text-xs mt-0.5">{b.category}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                {b.verified && (
                  <span className="text-green-500 text-xs">✓ verified</span>
                )}
                {b.boycottAlternativeFor && (
                  <span className="text-amber-500 text-xs flex items-center gap-1">
                    <ArrowLeftRight size={10} /> alt to {b.boycottAlternativeFor}
                  </span>
                )}
              </div>
            </div>
            <p className="text-zinc-600 text-xs mt-1 line-clamp-1">{b.description}</p>
          </button>
        ))}
      </div>

      {/* Business detail overlay */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center z-50 p-4">
          <BusinessCard business={selected} onClose={() => setSelected(null)} />
        </div>
      )}
    </div>
  )
}
