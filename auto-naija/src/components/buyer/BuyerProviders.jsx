'use client'

import { NotificationProvider } from './order-history/context/NotificationContext'

export default function BuyerProviders({ children }) {
  return <NotificationProvider>{children}</NotificationProvider>
}
