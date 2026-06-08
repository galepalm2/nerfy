import { useState, useCallback, useMemo } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SearchInput } from '@/components/ui/SearchInput'
import { LazyImage } from '@/components/patterns/LazyImage/LazyImage'
import { formatCurrency } from '@/utils'

// ─── Types ────────────────────────────────────────────────────────────────────

interface SuitItem {
  id: number
  name: string
  fabric: string
  price: number
  imageUrl: string
  inStock: boolean
}

// ─── Static demo data ─────────────────────────────────────────────────────────

const CATALOG: SuitItem[] = [
  { id: 1, name: 'Classic Navy Two-Piece', fabric: 'Super 110s Wool', price: 285, imageUrl: 'https://images.unsplash.com/photo-1594938298603-c8148c4b4057?w=400', inStock: true },
  { id: 2, name: 'Charcoal Slim Fit', fabric: 'Wool-Poly Blend', price: 195, imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400', inStock: true },
  { id: 3, name: 'Black Tie Tuxedo', fabric: 'Wool Barathea', price: 340, imageUrl: 'https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=400', inStock: false },
  { id: 4, name: 'Herringbone Three-Piece', fabric: 'Italian Wool', price: 395, imageUrl: 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=400', inStock: true },
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function SuitCatalog() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<number | null>(null)

  const handleSearch = useCallback((value: string) => {
    setQuery(value.toLowerCase())
  }, [])

  // useMemo prevents re-filtering on every render unrelated to query/CATALOG
  const filtered = useMemo(
    () =>
      CATALOG.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.fabric.toLowerCase().includes(query),
      ),
    [query],
  )

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Suit Catalog</h2>
        <span className="text-sm text-gray-500">{filtered.length} items</span>
      </div>

      <SearchInput
        label="Search suits"
        placeholder="Fabric, style, colour…"
        onSearch={handleSearch}
        className="mb-6 max-w-sm"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map((suit) => (
          <Card
            key={suit.id}
            onClick={() => setSelected(suit.id === selected ? null : suit.id)}
            className={suit.id === selected ? 'ring-2 ring-blue-500' : ''}
          >
            <LazyImage
              src={suit.imageUrl}
              alt={suit.name}
              aspectRatio="3/4"
              className="rounded-t-lg -mx-6 -mt-4 mb-3"
            />
            <p className="font-medium text-gray-900 dark:text-white text-sm">{suit.name}</p>
            <p className="text-xs text-gray-500 mt-0.5">{suit.fabric}</p>
            <div className="flex items-center justify-between mt-3">
              <span className="font-semibold text-gray-900 dark:text-white">
                {formatCurrency(suit.price)}
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  suit.inStock
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                {suit.inStock ? 'In stock' : 'Made to order'}
              </span>
            </div>
            {suit.id === selected && (
              <Button size="sm" className="w-full mt-3">
                Request this style
              </Button>
            )}
          </Card>
        ))}
      </div>
    </section>
  )
}
