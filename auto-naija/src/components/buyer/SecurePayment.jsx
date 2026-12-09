'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SecurePayment() {
  const router = useRouter()
  const [method, setMethod] = useState('escrow')

  return (
    <div className="min-h-screen bg-[#f7f9fc] pb-28 text-[#1b1a25]">
      {/* Fixed Header */}
      <header className="fixed left-0 right-0 top-0 z-40 border-b border-[#c8c4d9] bg-[#fcf8ff]">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="flex size-9 items-center justify-center rounded-full hover:bg-black/5"
          >
            <img src="/buyer-assets/secure-payment/2e0ab.svg" alt="" className="size-4" />
          </button>
          <h1 className="text-base font-bold text-[#1a3c6e]">Secure Payment</h1>
          <span className="size-9" aria-hidden="true" />
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-4 px-4 pt-20">
        {/* Steps Indicator */}
        <div className="flex items-center justify-between py-4">
          <div className="flex flex-col items-center">
            <div className="flex size-8 items-center justify-center rounded-full bg-[#1a3c6e]">
              <img src="/buyer-assets/secure-payment/2915f.svg" alt="" className="h-2 w-[11px]" />
            </div>
            <span className="mt-1 text-[11px] text-[#1b1a25]">Summary</span>
          </div>

          <div className="mx-2 h-px flex-1 bg-[#1a3c6e]" />

          <div className="flex flex-col items-center">
            <div className="flex size-8 items-center justify-center rounded-full bg-[#1a3c6e] text-sm font-medium text-white shadow-md">
              2
            </div>
            <span className="mt-1 text-[11px] font-semibold text-[#1a3c6e]">Payment</span>
          </div>

          <div className="mx-2 h-px flex-1 bg-[#c8c4d9]" />

          <div className="flex flex-col items-center">
            <div className="flex size-8 items-center justify-center rounded-full border-2 border-[#c8c4d9] text-sm font-medium text-[#787588]">
              3
            </div>
            <span className="mt-1 text-[11px] text-[#787588]">Secure</span>
          </div>
        </div>

        {/* Order Summary Card */}
        <section className="rounded-lg border border-[#c8c4d9] bg-white p-4 shadow-xs">
          <h2 className="text-base font-semibold text-[#1b1a25]">Order Summary</h2>
          <div className="mt-2 flex items-start gap-3">
            <div className="size-20 shrink-0 overflow-hidden rounded-md bg-[#f0ecfb]">
              <img
                src="/buyer-assets/secure-payment/ea85f.png"
                alt="Toyota Corolla Engine Block"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-[#1b1a25]">Toyota Corolla Engine Block</p>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-[#61646b]">
                  <img src="/buyer-assets/secure-payment/d8852.svg" alt="" className="h-2.5 w-2.5" />
                  <span>Autoparts Lagos</span>
                </div>
              </div>
              <p className="mt-2 text-base font-semibold text-[#1a3c6e]">₦ 420,000</p>
            </div>
          </div>
        </section>

        {/* Payment Method */}
        <section className="rounded-lg border border-[#c8c4d9] bg-white p-4 shadow-xs">
          <h2 className="pb-2 text-base font-semibold text-[#1b1a25]">Payment Method</h2>

          <button
            type="button"
            onClick={() => setMethod('escrow')}
            className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition ${
              method === 'escrow'
                ? 'border-[#1a3c6e] bg-[#f6f1ff]'
                : 'border-[#c8c4d9] bg-white'
            }`}
          >
            <span
              className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${
                method === 'escrow' ? 'border-[#1a3c6e] bg-[#1a3c6e]' : 'border-[#787588]'
              }`}
            >
              {method === 'escrow' && <span className="size-2 rounded-full bg-white" />}
            </span>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-[#1b1a25]">Escrow Payment</span>
                <span className="rounded-xs bg-[#fe7a32] px-2 py-0.5 text-[11px] text-[#622400]">
                  Recommended
                </span>
              </div>
              <p className="mt-1 text-xs text-[#61646b]">
                Funds are held securely until you confirm item receipt.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setMethod('direct')}
            className={`mt-2 flex w-full items-start gap-3 rounded-lg border p-3 text-left transition ${
              method === 'direct'
                ? 'border-[#1a3c6e] bg-[#f6f1ff]'
                : 'border-[#c8c4d9] bg-white'
            }`}
          >
            <span
              className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${
                method === 'direct' ? 'border-[#1a3c6e] bg-[#1a3c6e]' : 'border-[#787588]'
              }`}
            >
              {method === 'direct' && <span className="size-2 rounded-full bg-white" />}
            </span>
            <div className="flex-1">
              <span className="text-sm font-medium text-[#1b1a25]">Direct Payment</span>
              <p className="mt-1 text-xs text-[#61646b]">
                Pay the seller directly. Less secure for large transactions.
              </p>
            </div>
          </button>
        </section>

        {/* Price Breakdown */}
        <section className="rounded-lg border border-[#c8c4d9] bg-white p-4 shadow-xs">
          <h2 className="pb-2 text-base font-semibold text-[#1b1a25]">Price Breakdown</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#474556]">Subtotal</span>
              <span className="text-[#1b1a25]">₦ 420,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#474556]">GIG Delivery Fee</span>
              <span className="text-[#1b1a25]">₦ 15,000</span>
            </div>
            <div className="flex justify-between">
              <span className="flex items-center gap-1.5 text-[#474556]">
                Escrow Fee (1.5%)
                <img src="/buyer-assets/secure-payment/db2a7.svg" alt="" className="size-3" />
              </span>
              <span className="text-[#1b1a25]">₦ 6,300</span>
            </div>
            <div className="my-2 h-px bg-[#c8c4d9]" />
            <div className="flex items-center justify-between pt-1">
              <span className="text-base font-semibold text-[#1b1a25]">Total to Pay</span>
              <span className="text-[28px] font-bold leading-[34px] text-[#1a3c6e]">₦ 441,300</span>
            </div>
          </div>
        </section>
      </main>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#c8c4d9] bg-white px-4 py-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <div className="mx-auto max-w-3xl">
          <button
            type="button"
            onClick={() => router.push('/track-order')}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#1a3c6e] py-3 text-sm font-medium text-white shadow-xs hover:bg-[#143058]"
          >
            <img src="/buyer-assets/secure-payment/e9e93.svg" alt="" className="h-[17px] w-[13px]" />
            <span>{method === 'escrow' ? 'Pay with Escrow' : 'Pay Directly'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
