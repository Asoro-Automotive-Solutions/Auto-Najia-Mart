'use client'

import { useRouter } from 'next/navigation'
import VerifyPage from '../../components/buyer/auth-pages/pages/auth/VerifyPage'

export default function VerifyRoute() {
  const router = useRouter()
  return (
    <VerifyPage
      onResend={() => {}}
      onBackToLogin={() => router.push('/login')}
      onSubmit={() => router.push('/reset')}
    />
  )
}
