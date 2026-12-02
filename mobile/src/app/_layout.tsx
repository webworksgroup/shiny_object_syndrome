import { Stack } from 'expo-router'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { AppStateProvider, useAppState } from '@/hooks/useAppState'
import { colors } from '@/theme/colors'

function RootNavigator() {
  const { loading, activeProject } = useAppState()

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.violetLight} size="large" />
      </View>
    )
  }

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Protected guard={!!activeProject}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={!activeProject}>
        <Stack.Screen name="onboarding" />
      </Stack.Protected>
      <Stack.Screen
        name="new-idea"
        options={{ presentation: 'modal', headerShown: false }}
      />
      <Stack.Screen
        name="switch-project"
        options={{ presentation: 'modal', headerShown: false }}
      />
    </Stack>
  )
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AppStateProvider>
        <StatusBar style="light" />
        <RootNavigator />
      </AppStateProvider>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
