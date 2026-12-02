import { Tabs } from 'expo-router'
import { Text } from 'react-native'
import { colors } from '@/theme/colors'

function TabIcon({ emoji }: { emoji: string }) {
  return <Text style={{ fontSize: 20 }}>{emoji}</Text>
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.violetLight,
        tabBarInactiveTintColor: colors.textFaint,
        tabBarStyle: {
          backgroundColor: '#111219',
          borderTopColor: colors.border,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Focus', tabBarIcon: () => <TabIcon emoji="🎯" /> }}
      />
      <Tabs.Screen
        name="vault"
        options={{ title: 'Coffre', tabBarIcon: () => <TabIcon emoji="💡" /> }}
      />
      <Tabs.Screen
        name="journal"
        options={{ title: 'Journal', tabBarIcon: () => <TabIcon emoji="📝" /> }}
      />
      <Tabs.Screen
        name="stats"
        options={{ title: 'Stats', tabBarIcon: () => <TabIcon emoji="📊" /> }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: 'Réglages', tabBarIcon: () => <TabIcon emoji="⚙️" /> }}
      />
    </Tabs>
  )
}
