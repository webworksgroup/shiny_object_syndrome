import { router } from 'expo-router'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Card } from '@/components/Card'
import { formatDate } from '@/lib/date'
import { useAppState } from '@/hooks/useAppState'
import { colors, radius, spacing } from '@/theme/colors'
import type { Idea } from '@/types'

function ideaScore(idea: Idea): number {
  return idea.excitement + idea.alignment - idea.effort
}

export default function Vault() {
  const { state, archiveIdea, deleteIdea } = useAppState()

  const parked = state.ideas
    .filter((i) => i.status === 'parked')
    .sort((a, b) => ideaScore(b) - ideaScore(a))
  const others = state.ideas.filter((i) => i.status !== 'parked')

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Coffre à idées ({parked.length})</Text>

        {parked.length === 0 ? (
          <Card tone="subtle">
            <Text style={styles.emptyText}>
              Aucune idée en attente. Quand une nouvelle envie te traverse, capture-la depuis le
              tableau de bord au lieu de tout laisser tomber.
            </Text>
          </Card>
        ) : (
          <View style={{ gap: spacing.md }}>
            {parked.map((idea) => (
              <Card key={idea.id}>
                <View style={styles.ideaHeader}>
                  <View style={styles.ideaTitleBlock}>
                    <Text style={styles.ideaTitle}>{idea.title}</Text>
                    {!!idea.description && (
                      <Text style={styles.ideaDescription}>{idea.description}</Text>
                    )}
                    <Text style={styles.ideaDate}>Capturée le {formatDate(idea.createdAt)}</Text>
                  </View>
                  <View style={styles.scoreBadge}>
                    <Text style={styles.scoreText}>score {ideaScore(idea)}</Text>
                  </View>
                </View>

                <View style={styles.ratingsRow}>
                  <Text style={styles.ratingText}>🔥 {idea.excitement}/5</Text>
                  <Text style={styles.ratingText}>🎯 {idea.alignment}/5</Text>
                  <Text style={styles.ratingText}>⚙️ {idea.effort}/5</Text>
                </View>

                <View style={styles.ideaActions}>
                  <Pressable
                    style={[styles.actionButton, styles.promoteButton]}
                    onPress={() => router.push({ pathname: '/switch-project', params: { ideaId: idea.id } })}
                  >
                    <Text style={styles.promoteText}>Promouvoir</Text>
                  </Pressable>
                  <Pressable
                    style={[styles.actionButton, styles.archiveButton]}
                    onPress={() => archiveIdea(idea.id)}
                  >
                    <Text style={styles.archiveText}>Archiver</Text>
                  </Pressable>
                  <Pressable style={styles.actionButton} onPress={() => deleteIdea(idea.id)}>
                    <Text style={styles.deleteText}>Supprimer</Text>
                  </Pressable>
                </View>
              </Card>
            ))}
          </View>
        )}

        {others.length > 0 && (
          <View style={{ gap: spacing.sm }}>
            <Text style={styles.subheading}>Historique</Text>
            {others.map((idea) => (
              <View key={idea.id} style={styles.historyRow}>
                <Text style={styles.historyTitle}>{idea.title}</Text>
                <Text
                  style={[
                    styles.historyStatus,
                    idea.status === 'promoted' && styles.historyPromoted,
                  ]}
                >
                  {idea.status === 'promoted' ? 'promue' : 'archivée'}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.lg, gap: spacing.xl },
  heading: { color: colors.text, fontSize: 18, fontWeight: '700' },
  subheading: { color: colors.textMuted, fontSize: 16, fontWeight: '600' },
  emptyText: { color: colors.textFaint, fontSize: 14, textAlign: 'center', lineHeight: 20 },
  ideaHeader: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  ideaTitleBlock: { flex: 1, gap: 2 },
  ideaTitle: { color: colors.text, fontSize: 16, fontWeight: '600' },
  ideaDescription: { color: colors.textMuted, fontSize: 14 },
  ideaDate: { color: colors.textFaint, fontSize: 11, marginTop: 2 },
  scoreBadge: {
    backgroundColor: colors.violetBg,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  scoreText: { color: colors.violetLight, fontSize: 12, fontVariant: ['tabular-nums'] },
  ratingsRow: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.sm },
  ratingText: { color: colors.textMuted, fontSize: 12 },
  ideaActions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  actionButton: {
    paddingVertical: spacing.sm - 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
  },
  promoteButton: { backgroundColor: colors.violet },
  promoteText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  archiveButton: { borderWidth: 1, borderColor: colors.borderStrong },
  archiveText: { color: colors.text, fontSize: 13 },
  deleteText: { color: colors.textFaint, fontSize: 13 },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  historyTitle: { color: colors.textMuted, fontSize: 14 },
  historyStatus: { color: colors.textFaint, fontSize: 13 },
  historyPromoted: { color: colors.emerald },
})
