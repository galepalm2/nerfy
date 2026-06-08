"use client"

import { Business } from "@/lib/data"
import { MapPin, Phone, Globe, ShieldCheck, ArrowLeftRight } from "lucide-react"

type Props = {
  business: Business
  onClose: () => void
}

const CATEGORY_COLORS: Record<string, string> = {
  "Food & Drink": "bg-orange-500",
  "Health & Wellness": "bg-emerald-500",
  "Legal & Financial": "bg-blue-500",
  "Retail": "bg-purple-500",
  "Beauty & Barber": "bg-pink-500",
  "Tech & Creative": "bg-cyan-500",
  "Childcare & Education": "bg-yellow-500",
  "Trades & Home": "bg-stone-500",
  "Faith & Community": "bg-indigo-500",
}

export default function BusinessCard({ business, onClose }: Props) {
  const color = CATEGORY_COLORS[business.category] ?? "bg-zinc-500"

  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-4 w-72 shadow-2xl">
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full text-white ${color}`}>
            {business.category}
          </span>
          {business.verified && (
            <span className="ml-2 inline-flex items-center gap-1 text-xs text-green-400">
              <ShieldCheck size={12} /> Verified
            </span>
          )}
        </div>
        <button onClick={onClose} className="text-zinc-500 hover:text-white text-lg leading-none">
          ×
        </button>
      </div>

      <h2 className="text-white font-bold text-lg leading-tight mb-1">{business.name}</h2>
      <p className="text-zinc-400 text-sm mb-3">{business.description}</p>

      <div className="space-y-1.5 text-sm text-zinc-400">
        <div className="flex items-center gap-2">
          <MapPin size={13} className="text-green-400 shrink-0" />
          <span>{business.address}, {business.city}, {business.state}</span>
        </div>
        {business.phone && (
          <div className="flex items-center gap-2">
            <Phone size={13} className="text-green-400 shrink-0" />
            <span>{business.phone}</span>
          </div>
        )}
        {business.website && (
          <div className="flex items-center gap-2">
            <Globe size={13} className="text-green-400 shrink-0" />
            <a
              href={business.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-400 hover:underline"
            >
              Visit website
            </a>
          </div>
        )}
      </div>

      {business.boycottAlternativeFor && (
        <div className="mt-3 flex items-center gap-2 bg-zinc-800 rounded-lg px-3 py-2 text-xs text-amber-400">
          <ArrowLeftRight size={12} className="shrink-0" />
          <span>Alternative to <strong>{business.boycottAlternativeFor}</strong></span>
        </div>
      )}
    </div>
  )
}
