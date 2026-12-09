'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Car,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Play,
  Star,
  Menu,
  X,
} from 'lucide-react'

const thumbs = [
  '/buyer-assets/product-details/8707f.png',
  '/buyer-assets/product-details/8e272.png',
  '/buyer-assets/product-details/5bce7.png',
]

const distribution = [
  { stars: 5, count: 148, pct: '85%' },
  { stars: 4, count: 38, pct: '22%' },
  { stars: 3, count: 9, pct: '6%' },
  { stars: 2, count: 2, pct: '2%' },
  { stars: 1, count: 1, pct: '1%' },
]

const previewReviews = [
  {
    name: 'Chinedu D.',
    date: 'Feb 20, 2024',
    comment:
      'Excellent Service, got my break pads fast and they were exactly as described. Very Professional Seller. Will definitely buy again.',
  },
  {
    name: 'Titilayo P.',
    date: 'Feb 18, 2024',
    comment:
      'Excellent Service, got my break pads fast and they were exactly as described. Very Professional Seller.',
  },
]

export default function ProductDetailsPage() {
  const router = useRouter()
  const [activeImage, setActiveImage] = useState(0)
  const [activeTab, setActiveTab] = useState('about')
  const [isOpen, setIsOpen] = useState(false)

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

      <main className="max-w-6xl mx-auto px-6 pt-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#61646B] mb-6">
          <button
            type="button"
            onClick={() => router.push('/market-home')}
            className="flex items-center gap-1 hover:text-[#1A3C6E]"
          >
            <ArrowLeft size={13} />
            <span>Back to Marketplace</span>
          </button>
          <span>/</span>
          <Link href="/market-search" className="hover:text-[#1A3C6E]">
            Engine Parts
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#1B1A25]">Cylinder Heads</span>
        </div>

        {/* Top 2-Column Product Hero + Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Hero Image + Thumbnails */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#DCD7EB] rounded-xl overflow-hidden aspect-[4/3] flex items-center justify-center shadow-xs">
              <img
                src={thumbs[activeImage]}
                alt="Honda CR-V 2012-2016 Cylinder Head"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center gap-3 mt-4">
              {thumbs.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`size-16 rounded-lg overflow-hidden bg-white p-0.5 ${
                    activeImage === idx
                      ? 'border-2 border-[#1A3C6E]'
                      : 'border border-[#DCD7EB]'
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover rounded-md" />
                </button>
              ))}
              <Link
                href="/reviews"
                aria-label="View product video and reviews"
                className="size-16 rounded-lg border border-[#DCD7EB] bg-[#F1ECFF] flex items-center justify-center text-[#1A3C6E] hover:bg-[#E5DCFF]"
              >
                <Play size={18} />
              </Link>
            </div>
          </div>

          {/* Right: Core Info Card */}
          <div className="lg:col-span-5 bg-white border border-[#DCD7EB] rounded-xl p-6 shadow-xs">
            <div className="flex items-center gap-2">
              <span className="bg-[#EDE9FE] text-[#4B3F72] text-[10px] font-bold uppercase px-2.5 py-1 rounded">
                ENGINE PARTS
              </span>
              <span className="bg-[#FEE8D6] text-[#9A3412] text-[10px] font-bold uppercase px-2.5 py-1 rounded">
                USED
              </span>
            </div>

            <h1 className="text-2xl font-bold text-[#1B1A25] mt-3 leading-snug">
              Honda CR-V 2012-2016 Cylinder Head
            </h1>
            <p className="text-xs text-[#61646B] mt-1">Fits: Honda CR-V 2012-2016</p>

            <p className="text-xl font-extrabold text-[#1A3C6E] mt-4">₦280,000</p>

            <div className="flex items-center gap-1.5 mt-3 text-xs font-medium text-[#2E7D32]">
              <CheckCircle2 size={14} />
              <span>In-Stock Ready to Ship</span>
            </div>

            {/* Seller Mini Card */}
            <div className="mt-5 bg-[#F4F1FC] border border-[#E5E0F5] rounded-xl p-3.5 flex items-center justify-between">
              <Link href="/seller-details" className="flex items-center gap-3">
                <div className="size-9 rounded-full bg-[#1A3C6E] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  RA
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-semibold text-[#1B1A25]">Reliable Autos</span>
                    <CheckCircle2 size={12} className="text-[#2E7D32]" />
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-[#61646B] mt-0.5">
                    <Star size={11} className="fill-[#FE7A32] text-[#FE7A32]" />
                    <span className="text-[#FE7A32] font-medium">4.8</span>
                    <span>•</span>
                    <span
                      onClick={(e) => {
                        e.preventDefault()
                        router.push('/reviews')
                      }}
                      className="hover:underline"
                    >
                      98 Reviews
                    </span>
                  </div>
                </div>
              </Link>

              <div className="flex items-center gap-1 text-[11px] text-[#61646B]">
                <MapPin size={12} />
                <span>Port-Harcourt</span>
              </div>
            </div>

            <Link
              href="/chat-screens"
              className="mt-5 w-full bg-[#1A3C6E] hover:bg-[#143058] text-white font-semibold text-xs py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare size={15} />
              <span>Chat With Seller</span>
            </Link>
          </div>
        </div>

        {/* Middle Tabs */}
        <div className="mt-10 border-b border-[#DCD7EB] flex items-center gap-8 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`pb-3 font-medium transition ${
              activeTab === 'overview'
                ? 'border-b-2 border-[#1A3C6E] font-bold text-[#1A3C6E]'
                : 'text-[#61646B] hover:text-[#1A3C6E]'
            }`}
          >
            Product Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('about')}
            className={`pb-3 font-medium transition ${
              activeTab === 'about'
                ? 'border-b-2 border-[#1A3C6E] font-bold text-[#1A3C6E]'
                : 'text-[#61646B] hover:text-[#1A3C6E]'
            }`}
          >
            About Seller
          </button>
          <Link
            href="/reviews"
            className="pb-3 font-medium text-[#61646B] hover:text-[#1A3C6E]"
          >
            Reviews (186)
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

        {/* Bottom 2-Column Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-start">
          {/* Left Content */}
          <div className="lg:col-span-6">
            {activeTab === 'overview' ? (
              <div>
                <h2 className="text-lg font-bold text-[#1B1A25]">Product Overview</h2>
                <p className="mt-3 text-xs leading-relaxed text-[#474556]">
                  Genuine OEM Honda CR-V 2012-2016 2.4L DOHC Cylinder Head assembly. Pressure-tested,
                  machined flat, and inspected for valve seal integrity before listing.
                </p>
                <h3 className="mt-5 text-xs font-bold text-[#1B1A25]">Specifications:</h3>
                <ul className="mt-2 space-y-1.5 text-xs text-[#474556]">
                  <li>Compatibility: Honda CR-V 2012–2016 (2.4L i-VTEC)</li>
                  <li>Condition: Used — Tested &amp; Verified</li>
                  <li>Warranty: 30-day replacement guarantee via Escrow</li>
                </ul>
              </div>
            ) : activeTab === 'refund' ? (
              <div>
                <h2 className="text-lg font-bold text-[#1B1A25]">Refund Policy</h2>
                <p className="mt-3 text-xs leading-relaxed text-[#474556]">
                  Payments made through Auto-Naija Escrow are protected until you inspect and
                  confirm delivery. If the part is damaged or does not match the listing, you can
                  open a dispute within 48 hours for a full refund.
                </p>
              </div>
            ) : (
              <div>
                <h2 className="text-lg font-bold text-[#1B1A25]">About This Seller</h2>
                <div className="flex items-center gap-1.5 text-xs text-[#61646B] mt-1">
                  <MapPin size={13} />
                  <span>Ladipo Market, Lagos</span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#474556]">
                  Autoparts Lagos is a verified business specializing in genuine and aftermarket
                  auto parts for all major car brands. Operating from Ladipo Market, we have been
                  serving the Lagos automotive community since 2015.
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#474556]">
                  We pride ourselves on fast fulfillment, quality parts, and excellent customer
                  service. All our parts come with warranties where applicable.
                </p>

                <h3 className="mt-5 text-xs font-bold text-[#1B1A25]">Specialties:</h3>
                <ul className="mt-2 space-y-1.5 text-xs text-[#474556] pl-4">
                  <li>Brake systems (pads, rotors, calipers)</li>
                  <li>Suspension components</li>
                  <li>Engine parts and accessories</li>
                  <li>Electrical systems</li>
                  <li>AC and cooling systems</li>
                </ul>
              </div>
            )}
          </div>

          {/* Right: Product Reviews Card */}
          <div className="lg:col-span-6 bg-[#F9F7FD] border border-[#DCD7EB] rounded-xl p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1B1A25]">Product Reviews</h2>
              <Link href="/reviews" className="text-xs font-semibold text-[#1A3C6E] hover:underline">
                View All
              </Link>
            </div>

            <div className="flex items-center gap-6 mt-4">
              <div className="text-center min-w-[76px]">
                <div className="text-3xl font-extrabold text-[#1B1A25]">4.8</div>
                <div className="flex items-center justify-center gap-0.5 mt-1">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      size={12}
                      className={i < 4 ? 'text-[#FE7A32]' : 'fill-[#FE7A32] text-[#FE7A32]'}
                    />
                  ))}
                </div>
                <div className="text-[10px] text-[#61646B] mt-1">109 Reviews</div>
              </div>

              <div className="flex-1 space-y-1.5">
                {distribution.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2 text-[10px] text-[#61646B]">
                    <span className="w-2 text-right">{row.stars}</span>
                    <Star size={9} className="text-[#9CA3AF]" />
                    <div className="flex-1 h-1.5 bg-[#E5E0EF] rounded-full overflow-hidden">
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

            <div className="mt-5 space-y-4">
              {previewReviews.map((rev) => (
                <div key={rev.name} className="pt-3 border-t border-[#E5E0EF]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1B1A25]">{rev.name}</span>
                    <div className="flex items-center gap-0.5">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} size={11} className="text-[#FE7A32]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-[10px] text-[#61646B] mt-0.5">{rev.date}</p>
                  <p className="text-xs text-[#474556] mt-1.5 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>

            <Link
              href="/reviews"
              className="mt-5 block w-full text-center bg-white border border-[#DCD7EB] rounded-lg py-2.5 text-xs font-semibold text-[#1B1A25] hover:bg-[#F4F1FC]"
            >
              Load More Reviews
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
