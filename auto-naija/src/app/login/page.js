'use client'

import { useRouter } from 'next/navigation'
import LoginPage from '../../components/buyer/auth-pages/pages/auth/LoginPage'

export default function LoginRoute() {
  const router = useRouter()
  return (
    <LoginPage
      onBack={() => router.push('/onboarding')}
      onForgotPassword={() => router.push('/reset-password')}
      onSignUp={() => router.push('/register')}
      onGoogleLogin={() => router.push('/market-home')}
      onFacebookLogin={() => router.push('/market-home')}
      onSubmit={() => router.push('/market-home')}
    />
  )
}
