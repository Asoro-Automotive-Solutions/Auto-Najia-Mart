'use client'

import { useRouter } from 'next/navigation'
import NotificationSettingsPage from '../../components/buyer/order-history/pages/settings/NotificationSettingsPage'
import { navigateBuyerKey } from '../../components/buyer/buyerNavigation'

export default function NotificationsRoute() {
  const router = useRouter()
  return (
    <NotificationSettingsPage
      onNavigate={(key) => navigateBuyerKey(router, key)}
    />
  )
}
