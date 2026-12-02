import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Card } from '@/components/Card'
import { computeChallenges, computeStreaks } from '@/lib/challenges'
import { useAppState } from '@/hooks/useAppState'
import { colors, spacing } from '@/theme/colors'

export default function Stats() {
  const { state } = useAppState()
  const { currentStreak, longestStreak } = computeStreaks(state)
  const { projects, ideas, journal } = state

  const switches = journal.filter((j) => j.kind === 'switch').length
  const completed = projects.filter((p) => p.status === 'completed').length
  const abandoned = projects.filter((p) => p.status === 'abandoned').length
  const ideasParked = ideas.filter((i) => i.status === 'parked').length
  const ideasArchived = ideas.filter((i) => i.status === 'archived').length
  const ideasPromoted = ideas.filter((i) => i.status === 'promoted').length

  const cards = [
    { label: 'Streak actuel', value: `${currentStreak} j`, hint: 'sur le projet en cours' },
    { label: 'Meilleur streak', value: `${longestStreak} j`, hint: 'record personnel' },
    { label: 'Projets terminés', value: String(completed), hint: '🎉 objectif atteint' },
    { label: 'Changements de cap', value: String(switches), hint: 'projets abandonnés avant terme' },
    { label: 'Idées au coffre', value: String(ideasParked), hint: 'en attente' },
    { label: 'Idées promues', value: String(ideasPromoted), hint: 'devenues un projet' },
    { label: 'Idées archivées', value: String(ideasArchived), hint: 'laissées de côté sciemment' },
    { label: 'Projets abandonnés', value: String(abandoned), hint: 'total historique' },
  ]

  const challenges = computeChallenges(state)

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.grid}>
          {cards.map((c) => (
            <Card key={c.label} tone="subtle" style={styles.statCard}>
              <Text style={styles.statValue}>{c.value}</Text>
              <Text style={styles.statLabel}>{c.label}</Text>
              <Text style={styles.statHint}>{c.hint}</Text>
            </Card>
          ))}
        </View>

        <View style={{ gap: spacing.md }}>
          <Text style={styles.heading}>Badges</Text>
          <View style={styles.grid}>
            {challenges.map((c) => (
              <Card
                key={c.id}
                tone={c.achieved ? 'achieved' : 'subtle'}
                style={[styles.badgeCard, !c.achieved && styles.badgeDimmed]}
              >
                <Text style={styles.badgeIcon}>{c.icon}</Text>
                <Text style={styles.badgeTitle}>{c.title}</Text>
                <Text style={styles.badgeDescription}>{c.description}</Text>
                {c.progressLabel && <Text style={styles.badgeProgress}>{c.progressLabel}</Text>}
                {c.achieved && <Text style={styles.badgeAchieved}>Atteint ✓</Text>}
              </Card>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.lg, gap: spacing.xl },
  heading: { color: colors.text, fontSize: 18, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  statCard: { width: '47%', gap: 2 },
  statValue: { color: colors.text, fontSize: 22, fontWeight: '700' },
  statLabel: { color: colors.textMuted, fontSize: 13 },
  statHint: { color: colors.textFaint, fontSize: 11 },
  badgeCard: { width: '47%', gap: 4 },
  badgeDimmed: { opacity: 0.6 },
  badgeIcon: { fontSize: 22 },
  badgeTitle: { color: colors.text, fontSize: 14, fontWeight: '600', marginTop: 2 },
  badgeDescription: { color: colors.textFaint, fontSize: 11, lineHeight: 15 },
  badgeProgress: {
    color: colors.textFaint,
    fontSize: 11,
    fontVariant: ['tabular-nums'],
    marginTop: 4,
  },
  badgeAchieved: { color: colors.violetLight, fontSize: 11, fontWeight: '600', marginTop: 4 },
})
