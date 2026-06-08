"use client"

import { City } from "@/lib/data"
import CityTree from "./CityTree"

type Props = {
  cities: City[]
  selectedCity: string | null
  onSelectCity: (id: string) => void
}

export default function GlobalForest({ cities, selectedCity, onSelectCity }: Props) {
  return (
    <div className="w-full">
      <div className="mb-4">
        <h2 className="text-green-400 font-bold text-sm uppercase tracking-widest">The Forest</h2>
        <p className="text-zinc-500 text-xs">Every tree is a city. Every branch is a business. Tap to explore.</p>
      </div>

      {/* US map approximation — position trees by rough lat/lng percentages */}
      <div
        className="relative w-full rounded-xl bg-zinc-900 border border-zinc-800 overflow-hidden"
        style={{ paddingTop: "55%" }}
      >
        <div className="absolute inset-0">
          {/* Faint US outline suggestion */}
          <svg
            className="absolute inset-0 w-full h-full opacity-10"
            viewBox="0 0 100 55"
            preserveAspectRatio="none"
          >
            <text x="50" y="30" textAnchor="middle" fontSize="40" fill="#4ade80" opacity="0.05">
              🗺
            </text>
          </svg>

          {cities.map((city) => {
            // Map lat/lng to % positions within the div
            // US roughly: lng -125 to -65, lat 25 to 50
            const x = ((city.lng - -125) / (-65 - -125)) * 88 + 6
            const y = ((50 - city.lat) / (50 - 25)) * 80 + 8

            return (
              <div
                key={city.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <CityTree
                  count={city.businessCount}
                  cityName={city.name}
                  isSelected={selectedCity === city.id}
                  onClick={() => onSelectCity(city.id)}
                />
              </div>
            )
          })}
        </div>
      </div>

      <p className="text-zinc-600 text-xs text-center mt-2">
        {cities.reduce((sum, c) => sum + c.businessCount, 0)} businesses across{" "}
        {cities.filter((c) => c.businessCount > 0).length} cities
      </p>
    </div>
  )
}
