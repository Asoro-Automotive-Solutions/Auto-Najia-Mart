'use client'

import { useRouter } from 'next/navigation'
import RegisterPage from '../../components/buyer/auth-pages/pages/auth/RegisterPage'

export default function RegisterRoute() {
  const router = useRouter()
  return (
    <RegisterPage
      onBack={() => router.push('/onboarding')}
      onSignIn={() => router.push('/login')}
      onGoogleSignUp={() => router.push('/market-home')}
      onFacebookSignUp={() => router.push('/market-home')}
      onSubmit={() => router.push('/verify-code')}
    />
  )
}
