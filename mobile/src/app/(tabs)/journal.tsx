import { useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button } from '@/components/Button'
import { formatDateTime } from '@/lib/date'
import { useAppState } from '@/hooks/useAppState'
import { colors, radius, spacing } from '@/theme/colors'
import type { JournalEntry } from '@/types'

const KIND_META: Record<JournalEntry['kind'], { icon: string; label: string }> = {
  idea_captured: { icon: '💡', label: 'Idée capturée' },
  switch: { icon: '🔀', label: 'Changement de projet' },
  reflection: { icon: '📝', label: 'Réflexion' },
  completed: { icon: '🎉', label: 'Projet terminé' },
  stayed: { icon: '🚀', label: 'Nouveau départ' },
}

export default function Journal() {
  const { state, addReflection } = useAppState()
  const [note, setNote] = useState('')

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.inputRow}>
            <TextInput
              value={note}
              onChangeText={setNote}
              placeholder="Note une réflexion, une tentation résistée, un progrès..."
              placeholderTextColor={colors.textFaint}
              style={styles.input}
            />
            <Button
              onPress={() => {
                if (!note.trim()) return
                addReflection(note.trim())
                setNote('')
              }}
              disabled={!note.trim()}
              style={styles.addButton}
            >
              Ajouter
            </Button>
          </View>

          {state.journal.length === 0 ? (
            <Text style={styles.emptyText}>Ton journal est vide pour l&apos;instant.</Text>
          ) : (
            <View style={{ gap: spacing.sm }}>
              {state.journal.map((entry) => {
                const meta = KIND_META[entry.kind]
                return (
                  <View key={entry.id} style={styles.entryRow}>
                    <Text style={styles.entryIcon}>{meta.icon}</Text>
                    <View style={styles.entryBody}>
                      <Text style={styles.entryNote}>{entry.note}</Text>
                      <Text style={styles.entryMeta}>
                        {meta.label} · {formatDateTime(entry.date)}
                      </Text>
                    </View>
                  </View>
                )
              })}
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  container: { padding: spacing.lg, gap: spacing.lg },
  inputRow: { flexDirection: 'row', gap: spacing.sm },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    color: colors.text,
  },
  addButton: { paddingHorizontal: spacing.lg },
  emptyText: {
    color: colors.textFaint,
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: spacing.xl,
  },
  entryRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  entryIcon: { fontSize: 18 },
  entryBody: { flex: 1 },
  entryNote: { color: colors.text, fontSize: 14 },
  entryMeta: { color: colors.textFaint, fontSize: 12, marginTop: 2 },
})
