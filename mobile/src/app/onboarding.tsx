import { router } from 'expo-router'
import { useState } from 'react'
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { LabeledSlider } from '@/components/LabeledSlider'
import { TextField } from '@/components/TextField'
import { useAppState } from '@/hooks/useAppState'
import { colors, radius, spacing } from '@/theme/colors'

export default function Onboarding() {
  const { state, startProject } = useAppState()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [commitmentDays, setCommitmentDays] = useState(state.defaultCommitmentDays)
  const parkedIdeas = state.ideas.filter((i) => i.status === 'parked')

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.emoji}>🎯</Text>
            <Text style={styles.title}>Un seul projet à la fois</Text>
            <Text style={styles.subtitle}>
              Dis-nous sur quoi tu te concentres en ce moment. Les nouvelles idées auront leur
              propre coffre — elles n&apos;interrompront plus ce projet.
            </Text>
          </View>

          <Card style={styles.form}>
            <TextField
              label="Nom du projet"
              value={title}
              onChangeText={setTitle}
              placeholder="Ex : Lancer mon SaaS de facturation"
              autoFocus
            />
            <TextField
              label="Description"
              optional
              value={description}
              onChangeText={setDescription}
              placeholder="Pourquoi ce projet, quel est l'objectif ?"
              multiline
              numberOfLines={3}
            />
            <LabeledSlider
              label="Engagement minimum avant de pouvoir changer de projet"
              value={commitmentDays}
              onChange={setCommitmentDays}
              min={14}
              max={180}
              unit=" j"
              hint="Tu pourras toujours forcer un changement avant, mais ce sera marqué comme tel."
            />
            <Button
              onPress={() => startProject(title.trim(), description.trim(), Math.round(commitmentDays))}
              disabled={!title.trim()}
            >
              Commencer à me concentrer
            </Button>
          </Card>

          {parkedIdeas.length > 0 && (
            <View style={styles.vaultShortcut}>
              <Text style={styles.vaultTitle}>
                Ou reprends une idée de ton coffre ({parkedIdeas.length})
              </Text>
              {parkedIdeas.map((idea) => (
                <Pressable
                  key={idea.id}
                  style={styles.vaultRow}
                  onPress={() => router.push({ pathname: '/switch-project', params: { ideaId: idea.id } })}
                >
                  <Text style={styles.vaultRowText}>{idea.title}</Text>
                  <Text style={styles.vaultRowArrow}>→</Text>
                </Pressable>
              ))}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.xl,
  },
  header: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  emoji: {
    fontSize: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 21,
  },
  form: {
    gap: spacing.lg,
  },
  vaultShortcut: {
    gap: spacing.sm,
  },
  vaultTitle: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: '600',
  },
  vaultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  vaultRowText: {
    color: colors.text,
    fontSize: 14,
  },
  vaultRowArrow: {
    color: colors.textFaint,
  },
})
