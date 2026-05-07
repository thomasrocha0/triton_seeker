import { Stack, Redirect } from 'expo-router'
import { useSession } from '@/contexts/session'

export default function AuthLayout() {
  const { session, loading } = useSession()

  if (loading) return null
  if (session) return <Redirect href="/(tabs)" />

  return <Stack screenOptions={{ headerShown: false }} />
}
