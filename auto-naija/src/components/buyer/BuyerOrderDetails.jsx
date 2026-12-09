'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function BuyerOrderDetails() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-24 text-[#1b1a25]">
      {/* Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-[#1a3c6e] px-4 text-white shadow-md">
        <button
          type="button"
          onClick={() => router.back()}
          aria-label="Go back"
          className="flex size-9 items-center justify-center rounded-full hover:bg-white/10"
        >
          <img src="/buyer-assets/order-details/fa110.svg" alt="" className="size-4" />
        </button>
        <h1 className="text-base font-bold">Order Details</h1>
        <Link
          href="/help-support"
          aria-label="Order help"
          className="flex size-9 items-center justify-center rounded-full hover:bg-white/10"
        >
          <img src="/buyer-assets/order-details/3df8c.svg" alt="" className="h-4 w-1" />
        </Link>
      </header>

      <main className="mx-auto max-w-5xl space-y-3 p-4">
        {/* Status Card */}
        <section className="rounded-lg border border-[#c8c4d9] bg-white p-4 shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[#61646b]">Order #ANM-8821</p>
              <h2 className="mt-1 text-base font-bold text-[#1a3c6e]">In Transit</h2>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-[#e4dfff] px-3 py-1 text-[11px] text-[#150067]">
              <img src="/buyer-assets/order-details/d0c88.svg" alt="" className="h-[11px] w-[15px]" />
              <span>Expected Dec 12</span>
            </div>
          </div>

          <div className="mt-4 pl-3">
            <div className="space-y-4 border-l-2 border-[#c5c0ff] pl-4">
              <div className="relative">
                <span className="absolute -left-[23px] top-1 size-3 rounded-full bg-[#1a3c6e] shadow-[0_0_0_4px_white]" />
                <p className="text-sm font-medium text-[#1b1a25]">In Transit</p>
                <p className="text-xs text-[#61646b]">Package arrived at local facility.</p>
              </div>
              <div className="relative">
                <span className="absolute -left-[23px] top-1 size-3 rounded-full bg-[#c8c4d9] shadow-[0_0_0_4px_white]" />
                <p className="text-sm font-medium text-[#61646b]">Shipped</p>
              </div>
            </div>
          </div>

          <Link
            href="/track-order"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1a3c6e] px-4 py-3 text-sm font-medium text-white hover:bg-[#143058]"
          >
            <span>Track Order</span>
            <img src="/buyer-assets/order-details/d3302.svg" alt="" className="size-4" />
          </Link>
        </section>

        {/* Items Card */}
        <section className="rounded-lg border border-[#c8c4d9] bg-white p-4 shadow-xs">
          <h3 className="border-b border-[#c8c4d9] pb-2 text-base font-semibold text-[#1b1a25]">
            Items
          </h3>

          <div className="flex items-center gap-3 py-3">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-md bg-[#f0ecfb]">
              <img src="/buyer-assets/order-details/97213.svg" alt="" className="size-6" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#1b1a25]">OEM Brake Pad Set</p>
              <p className="text-xs text-[#61646b]">Qty: 1</p>
            </div>
            <span className="text-sm font-semibold text-[#1b1a25]">₦37,000</span>
          </div>

          <div className="flex items-center gap-3 border-t border-[#e5e0ef] py-3">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-md bg-[#f0ecfb]">
              <img src="/buyer-assets/order-details/97cd6.svg" alt="" className="size-[22px]" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#1b1a25]">Oil Filter Premium</p>
              <p className="text-xs text-[#61646b]">Qty: 2</p>
            </div>
            <span className="text-sm font-semibold text-[#1b1a25]">₦15,500</span>
          </div>
        </section>

        {/* Order Summary */}
        <section className="space-y-2 rounded-lg border border-[#c8c4d9] bg-white p-4 shadow-xs">
          <h3 className="border-b border-[#c8c4d9] pb-2 text-base font-semibold text-[#1b1a25]">
            Order Summary
          </h3>
          <div className="flex justify-between text-sm">
            <span className="text-[#61646b]">Subtotal</span>
            <span className="text-[#1b1a25]">₦52,500</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#61646b]">Delivery Fee</span>
            <span className="text-[#1b1a25]">₦2,000</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#61646b]">Escrow Fee</span>
            <span className="text-[#1b1a25]">₦500</span>
          </div>
          <div className="flex justify-between border-t border-[#c8c4d9] pt-3 text-base font-bold">
            <span className="text-[#1b1a25]">Total</span>
            <span className="text-[#1a3c6e]">₦55,000</span>
          </div>
        </section>

        {/* Delivery Address */}
        <section className="rounded-lg border border-[#c8c4d9] bg-white p-4 shadow-xs">
          <div className="flex items-center gap-2 pb-2">
            <img src="/buyer-assets/order-details/2c6f3.svg" alt="" className="h-5 w-4" />
            <h3 className="text-base font-semibold text-[#1b1a25]">Delivery Address</h3>
          </div>
          <p className="text-sm text-[#1b1a25]">John Doe</p>
          <p className="mt-0.5 text-sm text-[#61646b]">
            123 Mechanic Lane, Auto District, Lagos, Nigeria.
          </p>
          <p className="mt-0.5 text-sm text-[#61646b]">+234 800 123 4567</p>
        </section>
      </main>
    </div>
  )
}
