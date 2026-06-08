export type Business = {
  id: string
  name: string
  category: string
  address: string
  city: string
  state: string
  lat: number
  lng: number
  description: string
  website?: string
  phone?: string
  verified: boolean
  boycottAlternativeFor?: string
}

export type City = {
  id: string
  name: string
  state: string
  lat: number
  lng: number
  businessCount: number
}

export const CATEGORIES = [
  "Food & Drink",
  "Health & Wellness",
  "Legal & Financial",
  "Retail",
  "Beauty & Barber",
  "Tech & Creative",
  "Childcare & Education",
  "Trades & Home",
  "Faith & Community",
]

export const SEED_CITIES: City[] = [
  { id: "huntsville", name: "Huntsville", state: "AL", lat: 34.7304, lng: -86.5861, businessCount: 0 },
  { id: "atlanta", name: "Atlanta", state: "GA", lat: 33.749, lng: -84.388, businessCount: 0 },
  { id: "houston", name: "Houston", state: "TX", lat: 29.7604, lng: -95.3698, businessCount: 0 },
  { id: "chicago", name: "Chicago", state: "IL", lat: 41.8781, lng: -87.6298, businessCount: 0 },
  { id: "new-york", name: "New York", state: "NY", lat: 40.7128, lng: -74.006, businessCount: 0 },
  { id: "detroit", name: "Detroit", state: "MI", lat: 42.3314, lng: -83.0458, businessCount: 0 },
  { id: "jackson", name: "Jackson", state: "MS", lat: 32.2988, lng: -90.1848, businessCount: 0 },
  { id: "baltimore", name: "Baltimore", state: "MD", lat: 39.2904, lng: -76.6122, businessCount: 0 },
  { id: "los-angeles", name: "Los Angeles", state: "CA", lat: 34.0522, lng: -118.2437, businessCount: 0 },
  { id: "tulsa", name: "Tulsa", state: "OK", lat: 36.154, lng: -95.9928, businessCount: 0 },
]

export const SEED_BUSINESSES: Business[] = [
  {
    id: "b1",
    name: "Big Don's Burgers",
    category: "Food & Drink",
    address: "123 Oakwood Ave",
    city: "Huntsville",
    state: "AL",
    lat: 34.7304,
    lng: -86.5761,
    description: "Family-owned burger spot. Cash only on Sundays.",
    verified: true,
    boycottAlternativeFor: "McDonald's",
  },
  {
    id: "b2",
    name: "The Root Wellness Co.",
    category: "Health & Wellness",
    address: "456 MLK Blvd",
    city: "Huntsville",
    state: "AL",
    lat: 34.7354,
    lng: -86.5911,
    description: "Holistic health, massage therapy, and herbal remedies.",
    verified: true,
  },
  {
    id: "b3",
    name: "Greenwood Legal Group",
    category: "Legal & Financial",
    address: "789 Freedom Dr",
    city: "Huntsville",
    state: "AL",
    lat: 34.728,
    lng: -86.582,
    description: "Civil rights, family law, and business formation.",
    website: "https://example.com",
    verified: true,
  },
  {
    id: "b4",
    name: "Shrine of the Black Madonna Bookstore",
    category: "Retail",
    address: "946 Gordon St SW",
    city: "Atlanta",
    state: "GA",
    lat: 33.74,
    lng: -84.41,
    description: "Cultural bookstore and Pan-African resource center.",
    verified: true,
  },
  {
    id: "b5",
    name: "Slutty Vegan",
    category: "Food & Drink",
    address: "1542 Metropolitan Pkwy SW",
    city: "Atlanta",
    state: "GA",
    lat: 33.7199,
    lng: -84.4128,
    description: "Plant-based comfort food. Nationally known, community rooted.",
    verified: true,
    boycottAlternativeFor: "Chick-fil-A",
  },
  {
    id: "b6",
    name: "Dilla's Delights",
    category: "Food & Drink",
    address: "12541 W McNichols Rd",
    city: "Detroit",
    state: "MI",
    lat: 42.4195,
    lng: -83.1705,
    description: "Named after J Dilla. Donuts and community on the north end.",
    verified: true,
  },
]
