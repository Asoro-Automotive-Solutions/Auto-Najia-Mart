'use client'

import { useRouter } from 'next/navigation'
import ResetPasswordPage from '../../components/buyer/auth-pages/pages/auth/ResetPassword'

export default function ResetPasswordRoute() {
  const router = useRouter()
  return (
    <ResetPasswordPage
      onBackToLogin={() => router.push('/login')}
      onSubmit={() => router.push('/verify')}
    />
  )
}
