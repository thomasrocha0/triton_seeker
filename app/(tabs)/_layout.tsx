import { Tabs } from 'expo-router';

// Each <Tabs.Screen> maps a filename in this folder to a tab.
// The `name` prop must exactly match the filename (without the extension).
export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ title: 'Home' }}
      />
      <Tabs.Screen
        name="search"
        options={{ title: 'Search' }}
      />
    </Tabs>
  );
}
