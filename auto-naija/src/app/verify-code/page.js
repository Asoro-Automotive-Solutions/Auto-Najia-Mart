'use client'

import { useRouter } from 'next/navigation'
import VerificationCodePage from '../../components/buyer/auth-pages/pages/onboarding/VerificationCodePage'

export default function VerifyCodeRoute() {
  const router = useRouter()
  return (
    <VerificationCodePage
      onBack={() => router.push('/register')}
      onResend={() => {}}
      onSubmit={() => router.push('/market-home')}
    />
  )
}
