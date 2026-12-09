'use client'

import { useRouter } from 'next/navigation'
import OrderHistoryPage from '../../components/buyer/order-history/pages/orders/OrderHistoryPage'
import { navigateBuyerKey } from '../../components/buyer/buyerNavigation'

export default function OrdersRoute() {
  const router = useRouter()
  return (
    <OrderHistoryPage
      onBack={() => router.push('/market-home')}
      onNavigate={(key) => navigateBuyerKey(router, key)}
      onOrderClick={() => router.push('/order-details')}
    />
  )
}
