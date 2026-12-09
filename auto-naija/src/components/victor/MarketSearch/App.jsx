'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Car,
  Search,
  Heart,
  MessageSquare,
  Store,
  MapPin,
  ChevronDown,
  Menu,
  X,
  Check,
} from 'lucide-react'

const INITIAL_PRODUCTS = [
  {
    id: 1,
    title: 'Toyota Corolla 2014-2019 Engine Block',
    category: 'Engine Parts',
    condition: 'Used',
    price: 450000,
    image: '/market-assets/Corolla.jpg',
    seller: 'Autoparts Lagos',
    city: 'Lagos',
  },
  {
    id: 2,
    title: 'OEM Ceramic Brake Pad Set Front Axle',
    category: 'Brakes',
    condition: 'New',
    price: 37000,
    image: '/market-assets/Break.jpg',
    seller: 'Autoparts Lagos',
    city: 'Lagos',
  },
  {
    id: 3,
    title: 'Toyota Camry 2018 Alternator Assembly',
    category: 'Electrical',
    condition: 'Used',
    price: 85000,
    originalPrice: 90000,
    image: '/market-assets/Camry.jpg',
    seller: 'Abuja Auto Hub',
    city: 'Abuja',
  },
]

const CATEGORIES = ['Engine Parts', 'Brakes', 'Electrical']

const formatNaira = (amount) => `₦${Number(amount).toLocaleString('en-NG')}`

export default function App() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [selectedCategories, setSelectedCategories] = useState(['Engine Parts'])
  const [filterApplied, setFilterApplied] = useState(false)
  const [condition, setCondition] = useState('Used')
  const [conditionApplied, setConditionApplied] = useState(false)
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortBy, setSortBy] = useState('relevance')

  const toggleCategory = (cat) => {
    setFilterApplied(true)
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    )
  }

  const handleCondition = (cond) => {
    setConditionApplied(true)
    setCondition((prev) => (prev === cond && conditionApplied ? '' : cond))
  }

  const filteredProducts = useMemo(() => {
    let list = INITIAL_PRODUCTS.filter((item) => {
      if (query.trim()) {
        const q = query.trim().toLowerCase()
        const match =
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.city.toLowerCase().includes(q) ||
          item.seller.toLowerCase().includes(q)
        if (!match) return false
      }
      if (filterApplied && selectedCategories.length > 0) {
        if (!selectedCategories.includes(item.category)) return false
      }
      if (conditionApplied && condition) {
        if (item.condition !== condition) return false
      }
      if (minPrice !== '' && item.price < Number(minPrice)) return false
      if (maxPrice !== '' && item.price > Number(maxPrice)) return false
      return true
    })

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price)
    }
    return list
  }, [query, filterApplied, selectedCategories, conditionApplied, condition, minPrice, maxPrice, sortBy])

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#1B1A25] pb-16">
      {/* Header */}
      <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/market-home"
            className="flex items-center gap-2.5 text-[#1A3C6E] font-bold text-xl whitespace-nowrap"
          >
            <Car size={22} />
            <span>Auto-Naija Mart</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-600 focus:outline-none z-50"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <nav
            className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl p-6 flex flex-col gap-6 text-sm font-medium text-[#474556] z-40 transform transition-transform duration-300 ease-in-out md:static md:h-auto md:w-auto md:bg-transparent md:shadow-none md:p-0 md:flex-row md:items-center md:gap-7 md:transform-none ${
              isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'
            }`}
          >
            <Link href="/market-home" className="hover:text-[#1A3C6E]">
              Home
            </Link>
            <Link href="/market-search" className="font-bold text-[#1A3C6E]">
              Search
            </Link>
            <Link href="/chat-screens" className="hover:text-[#1A3C6E]">
              Chat
            </Link>
            <Link href="/orders" className="hover:text-[#1A3C6E]">
              Order
            </Link>
            <Link href="/profile" className="hover:text-[#1A3C6E]">
              Profile
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-5">
        {/* Search Input */}
        <div className="relative flex items-center bg-white border border-[#DCD7EB] rounded-xl px-4 h-12 shadow-xs">
          <Search size={18} className="text-[#9CA3AF] shrink-0 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Toyota, Camry 2018 2.5L"
            className="w-full bg-transparent text-sm text-[#1B1A25] placeholder:text-[#9CA3AF] focus:outline-none"
          />
        </div>

        {/* Sub-header */}
        <div className="flex items-center justify-between mt-5 mb-4">
          <div className="flex items-baseline gap-2.5">
            <h1 className="text-sm font-bold text-[#1B1A25]">All Parts</h1>
            <span className="text-xs text-[#61646B]">
              {filteredProducts.length === INITIAL_PRODUCTS.length && !query && !filterApplied && !conditionApplied
                ? '45 parts found'
                : `${filteredProducts.length} parts found`}
            </span>
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort results"
              className="appearance-none bg-white border border-[#DCD7EB] rounded-lg pl-3 pr-8 py-1.5 text-xs font-medium text-[#1B1A25] focus:outline-none"
            >
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#61646B]"
            />
          </div>
        </div>

        {/* Main Content: Filters + Product Grid */}
        <div className="flex flex-col md:flex-row gap-6 items-start">
          {/* Filters Sidebar */}
          <aside className="w-full md:w-56 shrink-0 bg-white border border-[#DCD7EB] rounded-xl p-4 shadow-xs">
            <h2 className="text-sm font-bold text-[#1B1A25] pb-3 border-b border-[#E5E7EB]">
              Filters
            </h2>

            {/* Category */}
            <div className="mt-4">
              <h3 className="text-xs font-semibold text-[#1B1A25] mb-2.5">Category</h3>
              <div className="space-y-2">
                {CATEGORIES.map((cat) => {
                  const checked = selectedCategories.includes(cat)
                  return (
                    <label
                      key={cat}
                      className="flex items-center gap-2 text-xs text-[#474556] cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCategory(cat)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                          checked
                            ? 'border-[#1A3C6E] bg-[#1A3C6E]'
                            : 'border-[#C8C4D9] bg-white'
                        }`}
                      >
                        {checked && (
                          <Check
                            size={12}
                            strokeWidth={3}
                            className="text-white"
                          />
                        )}
                      </span>
                      <span>{cat}</span>
                    </label>
                  )
                })}
              </div>
            </div>

            {/* Condition */}
            <div className="mt-5">
              <h3 className="text-xs font-semibold text-[#1B1A25] mb-2.5">Condition</h3>
              <div className="flex items-center gap-2">
                {['Used', 'New'].map((cond) => {
                  const active = condition === cond
                  return (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => handleCondition(cond)}
                      className={`px-3 py-1 rounded-md text-xs font-medium border transition ${
                        active
                          ? 'border-[#1A3C6E] bg-[#EEF2FF] text-[#1A3C6E]'
                          : 'border-[#DCD7EB] bg-white text-[#61646B] hover:border-[#1A3C6E]'
                      }`}
                    >
                      {cond}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Price Range */}
            <div className="mt-5">
              <h3 className="text-xs font-semibold text-[#1B1A25] mb-2.5">Price Range (₦)</h3>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min"
                  className="w-full border border-[#DCD7EB] rounded-md px-2.5 py-1.5 text-xs text-[#1B1A25] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1A3C6E]"
                />
                <span className="text-xs text-[#9CA3AF]">-</span>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  className="w-full border border-[#DCD7EB] rounded-md px-2.5 py-1.5 text-xs text-[#1B1A25] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1A3C6E]"
                />
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <section className="flex-1 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border border-[#DCD7EB] rounded-xl p-3 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="relative w-full h-44 bg-[#F5F5F7] rounded-lg overflow-hidden">
                      <span
                        className={`absolute top-2 left-2 z-10 text-[10px] font-semibold text-white px-2 py-0.5 rounded ${
                          product.condition === 'New' ? 'bg-[#22C55E]' : 'bg-[#FE7A32]'
                        }`}
                      >
                        {product.condition}
                      </span>
                      <button
                        type="button"
                        onClick={() => router.push('/favorites')}
                        aria-label="Add to favorites"
                        className="absolute top-2 right-2 z-10 p-1.5 bg-white/85 rounded-full text-gray-500 hover:text-red-500 transition-colors shadow-xs"
                      >
                        <Heart size={14} />
                      </button>
                      <Link href="/product-details" className="block w-full h-full">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    </div>

                    <p className="text-[10px] text-[#61646B] mt-3">{product.category}</p>

                    <Link href="/product-details" className="block mt-1 hover:text-[#1A3C6E]">
                      <h3 className="text-xs font-bold text-[#1B1A25] leading-snug line-clamp-2 min-h-[32px]">
                        {product.title}
                      </h3>
                    </Link>

                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-xl font-extrabold text-[#1A3C6E]">
                        {formatNaira(product.price)}
                      </span>
                      {product.originalPrice ? (
                        <span className="text-[11px] text-[#9CA3AF] line-through">
                          {formatNaira(product.originalPrice)}
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#F1F2F6] space-y-1 text-[11px] text-[#61646B]">
                      <Link
                        href="/seller-details"
                        className="flex items-center gap-1.5 hover:text-[#1A3C6E]"
                      >
                        <Store size={12} />
                        <span>{product.seller}</span>
                      </Link>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={12} />
                        <span>{product.city}</span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/chat-screens"
                    className="w-full mt-3 bg-[#1A3C6E] hover:bg-[#143058] text-white font-semibold text-xs py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare size={14} />
                    <span>Chat with seller</span>
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
