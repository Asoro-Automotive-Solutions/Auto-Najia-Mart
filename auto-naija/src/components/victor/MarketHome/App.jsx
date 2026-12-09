'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Grid,
  Compass,
  Cpu,
  Car,
  Layers,
  Sliders,
  Heart,
  MessageSquare,
  ArrowRight,
  Store,
  Star,
  Menu,
  X,
} from 'lucide-react'

const categories = [
  { id: 1, name: 'All Parts', icon: <Grid size={18} /> },
  { id: 2, name: 'Brakes', icon: <Compass size={18} /> },
  { id: 3, name: 'Electrical', icon: <Cpu size={18} /> },
  { id: 4, name: 'Body Parts', icon: <Car size={18} /> },
  { id: 5, name: 'Engine', icon: <Layers size={18} /> },
  { id: 6, name: 'Interiors', icon: <Sliders size={18} /> },
]

const products = [
  {
    id: 1,
    title: 'Toyota Corolla 2014-2019 Engine Block',
    category: 'Engine Parts',
    condition: 'Used',
    fitment: 'Fits: Honda CR-V 2012-2016',
    price: '₦450,000',
    originalPrice: '₦500,000',
    image: '/market-assets/engineplug.jpg',
    seller: 'Reliable Autos',
    rating: '4.8',
  },
  {
    id: 2,
    title: 'Honda CR-V 2012-2016 Cylinder Head',
    category: 'Engine Parts',
    condition: 'Used',
    fitment: 'Fits: Honda CR-V 2012-2016',
    price: '₦280,000',
    image: '/market-assets/cylinger.jpg',
    seller: 'AutoParts Lagos',
    rating: '4.5',
  },
  {
    id: 3,
    title: 'Iridium Spark Plugs Set of 4',
    category: 'Ignition',
    condition: 'New',
    fitment: 'Universal fit',
    price: '₦12,500',
    image: '/market-assets/plugs.jpg',
    seller: 'Speed Parts Co',
    rating: '4.9',
  },
]

export default function App() {
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#1B1A25] pb-16">
      {/* Header */}
      <header className="bg-white border-b border-[#E5E7EB] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/market-home" className="flex items-center gap-2.5 text-[#1A3C6E] font-bold text-xl whitespace-nowrap">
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
            <Link href="/market-home" className="font-bold text-[#1A3C6E]">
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

      <main className="max-w-6xl mx-auto px-6 mt-6">
        {/* Promo Banner */}
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#1A4380] via-[#173A70] to-[#133160] text-white p-8 md:p-12 shadow-sm">
          <img
            src="/market-assets/backgroundToolsAsoro.jpg"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity pointer-events-none"
          />

          <div className="relative z-10 max-w-md text-left">
            <span className="inline-block bg-[#FE7A32] text-[10px] tracking-wider font-bold uppercase px-2.5 py-1 rounded text-white">
              LIMITED OFFER
            </span>
            <h1 className="text-3xl md:text-4xl font-bold mt-4 leading-tight text-white">
              Up to 20% off <br />
              Engine parts
            </h1>
            <p className="text-blue-100/90 text-sm mt-3 max-w-xs leading-relaxed">
              Upgrade your vehicle&apos;s performance with premium parts from top brands.
            </p>
            <Link
              href="/market-search"
              className="mt-6 inline-block bg-white text-[#1A3C6E] hover:bg-gray-100 font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors shadow-xs"
            >
              Shop Now
            </Link>
          </div>

          {/* Decorative gear icon */}
          <div className="absolute -bottom-6 -right-4 text-[#4318FF] opacity-65 pointer-events-none hidden sm:block">
            <svg width="160" height="160" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3-1.57-3-3.5s1.07-3.5 3-3.5 3 1.57 3 3.5-1.07 3.5-3 3.5z" />
            </svg>
          </div>
        </div>

        {/* Select Category */}
        <section className="mt-8">
          <h2 className="text-sm font-bold text-[#1B1A25]">Select Category</h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 mt-4 max-w-4xl">
            {categories.map((cat) => (
              <Link
                href="/market-search"
                key={cat.id}
                className="flex flex-col items-center group"
              >
                <div className="w-12 h-12 rounded-full bg-[#F1ECFF] text-[#1A3C6E] flex items-center justify-center transition-transform group-hover:scale-105 group-hover:bg-[#E5DCFF]">
                  {cat.icon}
                </div>
                <span className="text-[11px] font-medium text-[#61646B] mt-2 text-center group-hover:text-[#1A3C6E]">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#1B1A25]">Featured Products</h2>
            <Link
              href="/market-search"
              className="text-xs font-semibold text-[#1A3C6E] flex items-center gap-1 hover:underline"
            >
              See all <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4 max-w-4xl">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-[#DCD7EB] rounded-xl p-3 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="relative w-full h-44 bg-[#F5F5F7] rounded-lg overflow-hidden">
                    <span className="absolute top-2 left-2 z-10 bg-[#FE7A32] text-[10px] font-semibold text-white px-2 py-0.5 rounded">
                      Escrow Available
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
                        className="object-cover w-full h-full"
                      />
                    </Link>
                  </div>

                  {/* Badges */}
                  <div className="flex items-center gap-1.5 mt-3">
                    <span className="text-[10px] bg-[#F1F2F6] text-[#474556] font-medium px-2 py-0.5 rounded">
                      {product.category}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                        product.condition === 'New'
                          ? 'bg-[#3B00ED] text-white'
                          : 'bg-[#FEE2E2] text-[#B91C1C]'
                      }`}
                    >
                      {product.condition}
                    </span>
                  </div>

                  {/* Title & Fitment */}
                  <Link href="/product-details" className="block mt-2 hover:text-[#1A3C6E]">
                    <h3 className="text-xs font-bold text-[#1B1A25] leading-snug line-clamp-2 min-h-[32px]">
                      {product.title}
                    </h3>
                  </Link>
                  <p className="text-[10px] text-[#61646B] mt-1">{product.fitment}</p>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-sm font-bold text-[#1B1A25]">{product.price}</span>
                    {product.originalPrice ? (
                      <span className="text-[10px] text-[#9CA3AF] line-through">
                        {product.originalPrice}
                      </span>
                    ) : null}
                  </div>

                  {/* Seller Info */}
                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#F1F2F6] text-[10px] text-[#61646B]">
                    <Link
                      href="/seller-details"
                      className="flex items-center gap-1 hover:text-[#1A3C6E]"
                    >
                      <Store size={12} />
                      <span>{product.seller}</span>
                    </Link>
                    <Link
                      href="/reviews"
                      className="flex items-center gap-0.5 text-[#FE7A32] font-semibold hover:underline"
                    >
                      <Star size={11} className="fill-[#FE7A32] text-[#FE7A32]" />
                      <span>{product.rating}</span>
                    </Link>
                  </div>
                </div>

                {/* CTA */}
                <Link
                  href="/chat-screens"
                  className="w-full mt-3 bg-[#3B00ED] hover:bg-[#2E00B8] text-white font-semibold text-xs py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare size={14} />
                  <span>Chat with Seller</span>
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
