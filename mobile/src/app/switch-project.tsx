import { router, useLocalSearchParams } from 'expo-router'
import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { LabeledSlider } from '@/components/LabeledSlider'
import { TextField } from '@/components/TextField'
import { daysSince } from '@/lib/date'
import { useAppState } from '@/hooks/useAppState'
import { colors, radius, spacing } from '@/theme/colors'

export default function SwitchProject() {
  const { ideaId } = useLocalSearchParams<{ ideaId: string }>()
  const { state, activeProject, switchToIdea } = useAppState()
  const idea = state.ideas.find((i) => i.id === ideaId)

  const [checks, setChecks] = useState({
    stillExcited: false,
    betterThanCurrent: false,
    readyToCommit: false,
  })
  const [reason, setReason] = useState('')
  const [commitmentDays, setCommitmentDays] = useState(state.defaultCommitmentDays)

  if (!idea) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Text style={styles.title}>Idée introuvable</Text>
          <Button onPress={() => router.back()}>Fermer</Button>
        </View>
      </SafeAreaView>
    )
  }

  const daysIn = activeProject ? daysSince(activeProject.startedAt) : 0
  const commitmentMet = !activeProject || daysIn >= activeProject.commitmentDays
  const daysLeft = activeProject ? Math.max(0, activeProject.commitmentDays - daysIn) : 0
  const allChecked = Object.values(checks).every(Boolean)

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Pressable onPress={() => router.back()} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </Pressable>

        <Text style={styles.title}>⏸️ Avant de changer de cap...</Text>

        {activeProject && !commitmentMet && (
          <Card style={{ backgroundColor: colors.amberBg, borderColor: colors.amberBorder }}>
            <Text style={styles.warningText}>
              Tu es sur <Text style={styles.bold}>{activeProject.title}</Text> depuis {daysIn}{' '}
              jour(s), sur les {activeProject.commitmentDays} promis. Il reste {daysLeft} jour(s)
              avant la fin de ton engagement.
            </Text>
          </Card>
        )}

        <Text style={styles.subtitle}>
          Coche honnêtement chaque point avant de promouvoir «{' '}
          <Text style={styles.bold}>{idea.title}</Text> » en projet actif :
        </Text>

        <View style={{ gap: spacing.sm }}>
          <CheckRow
            checked={checks.stillExcited}
            onToggle={() => setChecks((c) => ({ ...c, stillExcited: !c.stillExcited }))}
            label="Cette idée m'excite encore autant que le jour où je l'ai notée."
          />
          <CheckRow
            checked={checks.betterThanCurrent}
            onToggle={() => setChecks((c) => ({ ...c, betterThanCurrent: !c.betterThanCurrent }))}
            label="J'ai comparé objectivement avec mon projet actuel, et celle-ci est réellement plus prometteuse."
          />
          <CheckRow
            checked={checks.readyToCommit}
            onToggle={() => setChecks((c) => ({ ...c, readyToCommit: !c.readyToCommit }))}
            label="Je suis prêt·e à m'engager sur ce nouveau projet aussi longtemps que sur le précédent."
          />
        </View>

        <TextField
          label="Pourquoi ce changement, maintenant ?"
          optional
          value={reason}
          onChangeText={setReason}
          multiline
          numberOfLines={2}
        />

        <LabeledSlider
          label="Nouvel engagement minimum"
          value={commitmentDays}
          onChange={setCommitmentDays}
          min={14}
          max={180}
          unit=" j"
        />

        <Button
          variant="danger"
          disabled={!allChecked}
          onPress={() => {
            switchToIdea(idea.id, Math.round(commitmentDays), reason.trim())
            router.back()
          }}
        >
          {activeProject ? 'Abandonner le projet actuel et basculer' : 'Démarrer ce projet'}
        </Button>
        <Button variant="ghost" onPress={() => router.back()}>
          Rester concentré·e sur mon projet actuel
        </Button>
      </ScrollView>
    </SafeAreaView>
  )
}

function CheckRow({
  checked,
  onToggle,
  label,
}: {
  checked: boolean
  onToggle: () => void
  label: string
}) {
  return (
    <Pressable onPress={onToggle} style={styles.checkRow}>
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text style={styles.checkLabel}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.lg, gap: spacing.md },
  closeButton: { alignSelf: 'flex-end', padding: spacing.xs },
  closeText: { color: colors.textMuted, fontSize: 18 },
  title: { color: colors.text, fontSize: 20, fontWeight: '700' },
  subtitle: { color: colors.textMuted, fontSize: 14, lineHeight: 20 },
  bold: { fontWeight: '700', color: colors.text },
  warningText: { color: '#fcd34d', fontSize: 13, lineHeight: 19 },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.sm + 2,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  checkboxChecked: {
    backgroundColor: colors.violet,
    borderColor: colors.violet,
  },
  checkmark: { color: '#fff', fontSize: 13, fontWeight: '700' },
  checkLabel: { color: colors.text, fontSize: 13, flex: 1, lineHeight: 18 },
})
