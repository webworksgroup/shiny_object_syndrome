import { Redirect } from 'expo-router'
import { useAppState } from '@/hooks/useAppState'

export default function Index() {
  const { activeProject } = useAppState()
  return <Redirect href={activeProject ? '/(tabs)' : '/onboarding'} />
}
