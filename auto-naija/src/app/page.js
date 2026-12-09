'use client'

import { useRouter } from 'next/navigation'
import OnboardingPage from '../components/buyer/auth-pages/pages/onboarding/OnboardingPage'

export default function Home() {
  const router = useRouter()
  return (
    <OnboardingPage
      onGetStarted={() => router.push('/register')}
      onLogin={() => router.push('/login')}
    />
  )
}
