import { Tabs, Redirect } from 'expo-router'
import { Text } from 'react-native'
import { useSession } from '@/contexts/session'

export default function TabLayout() {
  const { session, loading } = useSession()

  if (loading) return null
  if (!session) return <Redirect href="/(auth)/login" />

  return (
    <Tabs
      screenOptions={{
        // Applies to all tabs
        tabBarActiveTintColor: '#d3e1e6',
        tabBarInactiveTintColor: '#00e673',
        tabBarStyle: {
          backgroundColor: '#eb0000',
          borderTopWidth: 1,
          borderTopColor: '#e60000',
        },
        tabBarLabelStyle: {
          fontFamily: 'Raleway-Variable',
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Text style={{ color, fontSize: size }}> Button</Text>,
        }}
      />
      <Tabs.Screen name="search" options={{ title: 'Search' }} />
    </Tabs>
  )
}
