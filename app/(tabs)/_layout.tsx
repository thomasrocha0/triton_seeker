import { Tabs } from 'expo-router';
import { StyleSheet, View, Text } from 'react-native';

// Each <Tabs.Screen> maps a filename in this folder to a tab.
// The `name` prop must exactly match the filename (without the extension).
export default function TabLayout() {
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
          tabBarIcon: ({color, size}) => (
            <Text style={{ color, fontSize: size}}> Button</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{ title: 'Search' }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
    tab: {
      fontFamily: "Raleway-Medium"
    },
})
