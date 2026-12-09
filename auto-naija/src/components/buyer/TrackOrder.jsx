'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function TrackOrder() {
  const router = useRouter()
  const [released, setReleased] = useState(false)

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-24 text-[#1b1a25]">
      {/* Fixed Header */}
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-[#c8c4d9] bg-[#fcf8ff]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="Go back"
              className="flex size-9 items-center justify-center rounded-full hover:bg-black/5"
            >
              <img src="/buyer-assets/track-order/42684.svg" alt="" className="size-4" />
            </button>
            <h1 className="text-lg font-bold text-[#1a3c6e] sm:text-2xl">Auto-Naija Mart</h1>
          </div>
          <span className="text-sm font-semibold text-[#1b1a25] sm:text-base">
            Order #ANM-8821
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-4 pt-20">
        {/* Escrow Protection Card */}
        <section className="relative flex items-center gap-4 overflow-hidden rounded-xl border border-[#1a3c6e] bg-white p-4 shadow-xs">
          <div className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-[#1a3c6e]/5" />
          <img src="/buyer-assets/track-order/e1fcb.svg" alt="" className="h-[53px] w-[44px] shrink-0" />
          <div>
            <h2 className="text-base font-semibold text-[#1b1a25]">
              {released ? 'Funds Released to Seller' : 'Escrow Active'}
            </h2>
            <p className="mt-1 text-sm text-[#61646b]">
              {released
                ? '₦420,000 has been released after your delivery confirmation.'
                : '₦420,000 protected until receipt is confirmed.'}
            </p>
          </div>
        </section>

        {/* Delivery Timeline */}
        <section className="rounded-xl border border-[#c8c4d9] bg-white p-6 shadow-xs">
          <h3 className="text-base font-semibold text-[#1b1a25]">Delivery Timeline</h3>

          <div className="mt-6 space-y-8 border-l-2 border-[#1a3c6e]/20 pl-6">
            {/* Delivered */}
            <div className={`relative ${released ? 'opacity-100' : 'opacity-50'}`}>
              <span
                className={`absolute -left-[35px] top-0 flex size-6 items-center justify-center rounded-full border-2 ${
                  released
                    ? 'border-[#1a3c6e] bg-[#1a3c6e]'
                    : 'border-[#c8c4d9] bg-white'
                }`}
              >
                {released && (
                  <img src="/buyer-assets/track-order/c7a53.svg" alt="" className="h-2 w-2.5" />
                )}
              </span>
              <h4 className="text-base font-semibold text-[#1b1a25]">Delivered</h4>
              <p className="mt-1 text-xs text-[#61646b]">
                {released ? 'Receipt confirmed by buyer.' : 'Pending delivery confirmation.'}
              </p>
            </div>

            {/* In-Transit */}
            <div className="relative">
              <span className="absolute -left-[35px] top-0 flex size-6 items-center justify-center rounded-full bg-[#1a3c6e] shadow-[0_0_0_4px_rgba(39,0,166,0.2)]">
                <span className="size-2 rounded-full bg-white" />
              </span>
              <h4 className="text-base font-bold text-[#1a3c6e]">In-Transit</h4>
              <p className="mt-1 text-xs text-[#61646b]">Package is on transit.</p>
            </div>

            {/* Order Confirmed */}
            <div className="relative">
              <span className="absolute -left-[35px] top-0 flex size-6 items-center justify-center rounded-full bg-[#1a3c6e]">
                <img src="/buyer-assets/track-order/c7a53.svg" alt="" className="h-2 w-2.5" />
              </span>
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-base font-semibold text-[#1b1a25]">Order Confirmed</h4>
                <span className="text-[11px] text-[#61646b]">Oct 24, 9:15 AM</span>
              </div>
              <p className="mt-1 text-xs text-[#61646b]">
                Payment secured in escrow. Order received by seller.
              </p>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="space-y-4 pt-2">
          <button
            type="button"
            onClick={() => setReleased(true)}
            disabled={released}
            className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white shadow-xs transition ${
              released ? 'bg-[#2e7d32] cursor-default' : 'bg-[#1a3c6e] hover:bg-[#143058]'
            }`}
          >
            <img src="/buyer-assets/track-order/3bdf3.svg" alt="" className="h-3 w-[22px]" />
            <span>
              {released ? 'Receipt Confirmed & Funds Released' : 'Confirm Receipt and Release Funds'}
            </span>
          </button>

          <Link
            href="/help-support"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#ba1a1a]/50 bg-white px-4 py-3 text-sm font-medium text-[#ba1a1a] hover:bg-red-50"
          >
            <img src="/buyer-assets/track-order/8ac19.svg" alt="" className="h-[19px] w-[22px]" />
            <span>Resolve Issues/Raise Dispute</span>
          </Link>
        </div>
      </main>
    </div>
  )
}
