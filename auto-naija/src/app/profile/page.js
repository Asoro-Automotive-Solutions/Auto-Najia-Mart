'use client'

import { Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import ProfilePage from '../../components/buyer/order-history/pages/profile/ProfilePage'
import { navigateBuyerKey } from '../../components/buyer/buyerNavigation'

function ProfileInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentTab = searchParams.get('tab') || 'personal_info'

  return (
    <ProfilePage
      initialTab={currentTab}
      onNavigate={(key) => navigateBuyerKey(router, key)}
      onLogOut={() => router.push('/logout-confirmation')}
    />
  )
}

export default function ProfileRoute() {
  return (
    <Suspense fallback={null}>
      <ProfileInner />
    </Suspense>
  )
}
