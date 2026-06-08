"use client"

import { useState } from "react"
import { CATEGORIES } from "@/lib/data"

type Props = {
  cityName: string
  onClose: () => void
}

export default function AddBusinessForm({ cityName, onClose }: Props) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: "",
    category: "",
    address: "",
    description: "",
    website: "",
    phone: "",
    boycottAlternativeFor: "",
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // In production this would write to Supabase
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 w-full max-w-md text-center">
        <div className="text-4xl mb-3">🌱</div>
        <h2 className="text-white font-bold text-lg mb-2">Submitted for review</h2>
        <p className="text-zinc-400 text-sm mb-4">
          Thanks for planting a seed in {cityName}. Community members will verify it before it goes live.
        </p>
        <button onClick={onClose} className="text-green-400 text-sm hover:underline">
          Back to the city
        </button>
      </div>
    )
  }

  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-5 w-full max-w-md max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white font-bold text-lg">Add a business in {cityName}</h2>
        <button onClick={onClose} className="text-zinc-500 hover:text-white text-xl leading-none">×</button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          required
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Business name *"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm placeholder-zinc-600 outline-none focus:border-green-600"
        />

        <select
          required
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-600 text-white"
        >
          <option value="" className="text-zinc-600">Category *</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <input
          required
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Street address *"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm placeholder-zinc-600 outline-none focus:border-green-600"
        />

        <textarea
          required
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="What do they offer? *"
          rows={2}
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm placeholder-zinc-600 outline-none focus:border-green-600 resize-none"
        />

        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone (optional)"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm placeholder-zinc-600 outline-none focus:border-green-600"
        />

        <input
          name="website"
          value={form.website}
          onChange={handleChange}
          placeholder="Website (optional)"
          className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm placeholder-zinc-600 outline-none focus:border-green-600"
        />

        <div>
          <label className="text-zinc-500 text-xs mb-1 block">
            Boycott alternative for (optional) — e.g. "McDonald's"
          </label>
          <input
            name="boycottAlternativeFor"
            value={form.boycottAlternativeFor}
            onChange={handleChange}
            placeholder="Which brand does this replace?"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-white text-sm placeholder-zinc-600 outline-none focus:border-green-600"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-500 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
        >
          Plant this business 🌱
        </button>
      </form>
    </div>
  )
}
