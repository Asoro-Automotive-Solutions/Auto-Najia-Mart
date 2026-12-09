'use client'

import { useRouter } from 'next/navigation'
import ResetPage from '../../components/buyer/auth-pages/pages/auth/ResetPage'

export default function ResetRoute() {
  const router = useRouter()
  return <ResetPage onSubmit={() => router.push('/reset-success')} />
}
