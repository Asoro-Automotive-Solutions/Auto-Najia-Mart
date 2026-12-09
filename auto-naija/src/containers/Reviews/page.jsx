'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Car,
  CheckCircle2,
  MessageSquare,
  Search,
  SlidersHorizontal,
  Star,
  Menu,
  X,
} from 'lucide-react'

const distribution = [
  { stars: 5, count: 148, pct: '85%' },
  { stars: 4, count: 38, pct: '22%' },
  { stars: 3, count: 9, pct: '6%' },
  { stars: 2, count: 2, pct: '2%' },
  { stars: 1, count: 1, pct: '1%' },
]

const initialReviews = [
  {
    id: 1,
    name: 'Chinedu D.',
    date: 'Feb 20, 2024',
    rating: 5,
    comment:
      'Excellent Service, got my break pads fast and they were exactly as described. Very Professional Seller. Will definitely buy again. Installation was smooth.',
  },
  {
    id: 2,
    name: 'Titilayo P.',
    date: 'Feb 18, 2024',
    rating: 5,
    comment:
      'Perfect fit for my 2015 CRV. Braking power is restored to factory feel. No squeaks out of the box. Highly recommend this brand and seller.',
  },
  {
    id: 3,
    name: 'Woleolu K.',
    date: 'Feb 15, 2024',
    rating: 5,
    comment:
      'Got my break pads fast and they were exactly as described. Packaging was solid too. Took one star off only because the tracking updated a bit late, but the product is solid.',
  },
]

export default function ReviewsPage() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('reviews')
  const [searchQuery, setSearchQuery] = useState('')
  const [showAll, setShowAll] = useState(false)

  const filteredReviews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const base = q
      ? initialReviews.filter(
          (r) =>
            r.name.toLowerCase().includes(q) ||
            r.comment.toLowerCase().includes(q)
        )
      : initialReviews
    return showAll ? base : base
  }, [searchQuery, showAll])

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#1B1A25] pb-16">
      {/* Top Navbar */}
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
            <Link href="/market-search" className="hover:text-[#1A3C6E]">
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

      <main className="max-w-6xl mx-auto px-6 pt-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Sidebar: Product + Seller Summary */}
          <aside className="w-full lg:w-72 shrink-0 space-y-4">
            <div className="bg-white border border-[#DCD7EB] rounded-xl p-4 shadow-xs">
              <Link href="/product-details" className="block rounded-lg overflow-hidden bg-[#F5F5F7] aspect-[4/3]">
                <img
                  src="/buyer-assets/reviews/5c967.png"
                  alt="Premium Ceramic Brake Pad Set"
                  className="w-full h-full object-cover"
                />
              </Link>

              <Link href="/product-details" className="block mt-3 hover:text-[#1A3C6E]">
                <h1 className="text-base font-bold text-[#1B1A25] leading-snug">
                  Premium Ceramic Brake Pad Set
                </h1>
              </Link>
              <p className="text-[11px] text-[#61646B] mt-1">
                Fits: Honda CR-V 2012-2016 • Front Axle
              </p>

              <div className="flex items-center justify-between mt-4">
                <span className="text-lg font-extrabold text-[#1A3C6E]">$125.00</span>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#EEF2FF] px-2.5 py-1 text-[11px] font-medium text-[#1A3C6E]">
                  <CheckCircle2 size={12} />
                  <span>In Stock</span>
                </span>
              </div>

              <Link
                href="/chat-screens"
                className="mt-4 w-full bg-[#1A3C6E] hover:bg-[#143058] text-white font-semibold text-xs py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare size={14} />
                <span>Chat With Seller</span>
              </Link>
            </div>

            {/* Seller Card */}
            <Link
              href="/seller-details"
              className="flex items-center gap-3 bg-white border border-[#DCD7EB] rounded-xl p-4 shadow-xs hover:border-[#1A3C6E] transition-colors"
            >
              <div className="size-10 rounded-full bg-[#3B00ED] text-white text-xs font-bold flex items-center justify-center shrink-0">
                AP
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-semibold text-[#1B1A25]">AutoParts Pro</span>
                  <CheckCircle2 size={13} className="text-[#1A3C6E]" />
                </div>
                <p className="text-[11px] text-[#61646B] mt-0.5">
                  98% Positive Feedback • 1.2k Reviews
                </p>
              </div>
            </Link>
          </aside>

          {/* Right Main Content */}
          <section className="flex-1 w-full">
            {/* Tabs */}
            <div className="border-b border-[#DCD7EB] flex items-center gap-8 text-xs">
              <Link
                href="/product-details"
                className="pb-3 font-medium text-[#61646B] hover:text-[#1A3C6E]"
              >
                Product Overview
              </Link>
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 font-medium transition ${
                  activeTab === 'reviews'
                    ? 'border-b-2 border-[#1A3C6E] font-bold text-[#1A3C6E]'
                    : 'text-[#61646B] hover:text-[#1A3C6E]'
                }`}
              >
                Reviews (186)
              </button>
              <Link
                href="/seller-details"
                className="pb-3 font-medium text-[#61646B] hover:text-[#1A3C6E]"
              >
                About Seller
              </Link>
              <button
                type="button"
                onClick={() => setActiveTab('refund')}
                className={`pb-3 font-medium transition ${
                  activeTab === 'refund'
                    ? 'border-b-2 border-[#1A3C6E] font-bold text-[#1A3C6E]'
                    : 'text-[#61646B] hover:text-[#1A3C6E]'
                }`}
              >
                Refund Policy
              </button>
            </div>

            {activeTab === 'refund' ? (
              <div className="mt-6 bg-white border border-[#DCD7EB] rounded-xl p-6 shadow-xs">
                <h2 className="text-base font-bold text-[#1B1A25]">Escrow Refund Policy</h2>
                <p className="mt-2 text-xs leading-relaxed text-[#474556]">
                  All eligible orders paid via Auto-Naija Escrow are protected until you inspect and
                  confirm the delivered auto part. Raise a dispute within 48 hours of delivery if
                  anything does not match the listing.
                </p>
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                {/* Rating Summary Card */}
                <div className="bg-white border border-[#DCD7EB] rounded-xl p-6 shadow-xs flex flex-col sm:flex-row items-center gap-8">
                  <div className="text-center min-w-[90px]">
                    <div className="text-4xl font-extrabold text-[#1B1A25]">4.8</div>
                    <div className="flex items-center justify-center gap-0.5 mt-1.5">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star
                          key={i}
                          size={14}
                          className="fill-[#FE7A32] text-[#FE7A32]"
                        />
                      ))}
                    </div>
                    <div className="text-[11px] text-[#61646B] mt-1">186 Reviews</div>
                  </div>

                  <div className="flex-1 w-full space-y-2">
                    {distribution.map((row) => (
                      <div key={row.stars} className="flex items-center gap-2.5 text-[11px] text-[#61646B]">
                        <span className="w-2 text-right">{row.stars}</span>
                        <Star size={10} className="fill-[#FE7A32] text-[#FE7A32]" />
                        <div className="flex-1 h-2 bg-[#E5E0EF] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#FE7A32] rounded-full"
                            style={{ width: row.pct }}
                          />
                        </div>
                        <span className="w-6 text-right">{row.count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Customer Reviews Header + Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="text-sm font-bold text-[#1B1A25]">Customer Reviews</h2>
                  <div className="flex items-center gap-2">
                    <div className="relative flex items-center bg-white border border-[#DCD7EB] rounded-lg px-3 h-9 w-full sm:w-56">
                      <Search size={14} className="text-[#9CA3AF] mr-2 shrink-0" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search reviews..."
                        className="w-full bg-transparent text-xs text-[#1B1A25] placeholder:text-[#9CA3AF] focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      aria-label="Filter reviews"
                      className="size-9 flex items-center justify-center bg-white border border-[#DCD7EB] rounded-lg text-[#474556] hover:border-[#1A3C6E]"
                    >
                      <SlidersHorizontal size={14} />
                    </button>
                  </div>
                </div>

                {/* Reviews List */}
                <div className="space-y-4">
                  {filteredReviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="bg-white border border-[#DCD7EB] rounded-xl p-5 shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#1B1A25]">{rev.name}</span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#1A3C6E]">
                            <CheckCircle2 size={10} />
                            <span>VERIFIED BUYER</span>
                          </span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              size={12}
                              className="fill-[#FE7A32] text-[#FE7A32]"
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-[11px] text-[#61646B] mt-1">{rev.date}</p>
                      <p className="text-xs text-[#474556] mt-2.5 leading-relaxed">
                        {rev.comment}
                      </p>
                    </article>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="w-full rounded-lg bg-[#EDEAF5] hover:bg-[#E2DDF0] py-3 text-xs font-medium text-[#474556] transition-colors"
                >
                  {showAll ? 'Showing Latest Reviews' : 'Load More Reviews'}
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}
