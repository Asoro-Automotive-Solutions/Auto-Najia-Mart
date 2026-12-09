'use client'

import { useRouter } from 'next/navigation'
import PasswordResetSuccessPage from '../../components/buyer/auth-pages/pages/auth/PasswordResetSuccessPage'

export default function ResetSuccessRoute() {
  const router = useRouter()
  return <PasswordResetSuccessPage onBackToLogin={() => router.push('/login')} />
}
