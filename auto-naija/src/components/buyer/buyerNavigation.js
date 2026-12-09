export function navigateBuyerKey(router, key) {
  switch (key) {
    case 'home':
      router.push('/market-home')
      break
    case 'search':
      router.push('/market-search')
      break
    case 'chat':
      router.push('/chat-screens')
      break
    case 'order':
    case 'orders':
      router.push('/orders')
      break
    case 'profile':
      router.push('/profile')
      break
    case 'notifications':
      router.push('/notifications')
      break
    case 'security':
      router.push('/password-security')
      break
    case 'support':
    case 'help':
      router.push('/help-support')
      break
    case 'favorites':
      router.push('/favorites')
      break
    default:
      break
  }
}
