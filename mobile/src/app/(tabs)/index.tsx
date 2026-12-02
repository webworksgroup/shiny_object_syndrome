import { router } from 'expo-router'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { needsWeeklyReflectionNudge } from '@/lib/challenges'
import { daysSince, formatDate } from '@/lib/date'
import { useAppState } from '@/hooks/useAppState'
import { colors, spacing } from '@/theme/colors'

export default function Dashboard() {
  const { activeProject, state, completeProject } = useAppState()

  if (!activeProject) return null // garded by Stack.Protected

  const daysIn = daysSince(activeProject.startedAt)
  const progress = Math.min(100, Math.round((daysIn / activeProject.commitmentDays) * 100))
  const commitmentMet = daysIn >= activeProject.commitmentDays
  const parkedCount = state.ideas.filter((i) => i.status === 'parked').length

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Card tone="violet" style={styles.heroCard}>
          <Text style={styles.eyebrow}>PROJET ACTIF</Text>
          <Text style={styles.heroTitle}>{activeProject.title}</Text>
          {!!activeProject.description && (
            <Text style={styles.heroDescription}>{activeProject.description}</Text>
          )}

          <View style={styles.progressSection}>
            <View style={styles.progressRow}>
              <Text style={styles.progressLabel}>
                Jour {daysIn} depuis le {formatDate(activeProject.startedAt)}
              </Text>
              <Text style={styles.progressLabel}>
                {commitmentMet ? 'Engagement tenu ✅' : `${activeProject.commitmentDays - daysIn} j restants`}
              </Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
          </View>

          <View style={styles.actions}>
            <Button onPress={() => router.push('/new-idea')} style={styles.flexButton}>
              ✨ J&apos;ai une nouvelle idée
            </Button>
          </View>
          {commitmentMet && (
            <Button
              variant="secondary"
              onPress={() => completeProject(activeProject.id)}
              style={styles.completeButton}
            >
              🎉 Marquer comme terminé
            </Button>
          )}
        </Card>

        <Card tone="subtle">
          <Text style={styles.infoText}>
            Tu as <Text style={styles.infoStrong}>{parkedCount}</Text> idée(s) en attente dans ton
            coffre. Elles ne partent nulle part — regarde-les quand ce projet sera terminé.
          </Text>
        </Card>

        {needsWeeklyReflectionNudge(state.journal) && (
          <Card
            tone="subtle"
            style={styles.nudgeCard}
          >
            <Text style={styles.nudgeText} onPress={() => router.navigate('/journal')}>
              📝 Pas encore de réflexion notée cette semaine — deux lignes suffisent.
            </Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.lg, gap: spacing.lg },
  heroCard: { gap: spacing.xs },
  eyebrow: {
    color: colors.violetLight,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '700',
  },
  heroDescription: {
    color: colors.textMuted,
    fontSize: 15,
    marginTop: spacing.xs,
  },
  progressSection: {
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressLabel: {
    color: colors.textMuted,
    fontSize: 13,
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: colors.violet,
  },
  actions: {
    flexDirection: 'row',
    marginTop: spacing.lg,
  },
  flexButton: {
    flex: 1,
  },
  completeButton: {
    marginTop: spacing.sm,
    borderColor: colors.emeraldBorder,
  },
  infoText: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  infoStrong: {
    color: colors.text,
    fontWeight: '700',
  },
  nudgeCard: {
    backgroundColor: colors.surfaceSubtle,
  },
  nudgeText: {
    color: colors.textMuted,
    fontSize: 14,
  },
})
