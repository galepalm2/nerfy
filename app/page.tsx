"use client"

import { useState, useMemo } from "react"
import { SEED_CITIES, SEED_BUSINESSES, City } from "@/lib/data"
import GlobalForest from "@/components/GlobalForest"
import CityView from "@/components/CityView"
import AddBusinessForm from "@/components/AddBusinessForm"

export default function Home() {
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null)
  const [showAdd, setShowAdd] = useState(false)

  const cities = useMemo(() => {
    return SEED_CITIES.map((city) => ({
      ...city,
      businessCount: SEED_BUSINESSES.filter((b) => b.city === city.name).length,
    }))
  }, [])

  const selectedCity = cities.find((c) => c.id === selectedCityId) ?? null
  const cityBusinesses = selectedCity
    ? SEED_BUSINESSES.filter((b) => b.city === selectedCity.name)
    : []

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">🌳</span>
          <div>
            <h1 className="text-white font-bold text-base leading-none">Nerfy</h1>
            <p className="text-zinc-600 text-xs">Keep the dollar in the community</p>
          </div>
        </div>
        {selectedCity && (
          <button
            onClick={() => setShowAdd(true)}
            className="bg-green-700 hover:bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full transition-colors"
          >
            + Add business
          </button>
        )}
      </header>

      {/* Main content */}
      <main className="max-w-2xl mx-auto px-4 py-6">
        {!selectedCity ? (
          <GlobalForest
            cities={cities}
            selectedCity={selectedCityId}
            onSelectCity={setSelectedCityId}
          />
        ) : (
          <CityView
            city={selectedCity}
            businesses={cityBusinesses}
            onBack={() => setSelectedCityId(null)}
          />
        )}
      </main>

      {/* Boycott banner */}
      {!selectedCity && (
        <div className="fixed bottom-0 left-0 right-0 bg-amber-950 border-t border-amber-800 px-4 py-3">
          <p className="text-amber-400 text-xs text-center max-w-md mx-auto">
            <span className="font-bold">Redirecting spending matters.</span>{" "}
            Look for the ⇄ icon to find Black-owned alternatives to boycotted brands.
          </p>
        </div>
      )}

      {/* Add business modal */}
      {showAdd && selectedCity && (
        <div className="fixed inset-0 bg-black/70 flex items-end sm:items-center justify-center z-50 p-4">
          <AddBusinessForm
            cityName={selectedCity.name}
            onClose={() => setShowAdd(false)}
          />
        </div>
      )}
    </div>
  )
}
