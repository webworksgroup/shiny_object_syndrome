import { router } from 'expo-router'
import { useState } from 'react'
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { LabeledSlider } from '@/components/LabeledSlider'
import { TextField } from '@/components/TextField'
import { useAppState } from '@/hooks/useAppState'
import { colors, spacing } from '@/theme/colors'

export default function NewIdea() {
  const { captureIdea } = useAppState()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [excitement, setExcitement] = useState(4)
  const [alignment, setAlignment] = useState(3)
  const [effort, setEffort] = useState(3)
  const [saved, setSaved] = useState(false)

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <Pressable onPress={() => router.back()} style={styles.closeButton}>
            <Text style={styles.closeText}>✕</Text>
          </Pressable>

          {saved ? (
            <View style={styles.savedBlock}>
              <Text style={styles.savedEmoji}>🗄️</Text>
              <Text style={styles.savedTitle}>Idée sécurisée ✅</Text>
              <Text style={styles.savedText}>
                Elle est dans ton coffre à idées, à l&apos;abri. Ton projet actuel n&apos;a pas
                bougé.
              </Text>
              <Button onPress={() => router.back()}>Retour au projet en cours</Button>
            </View>
          ) : (
            <>
              <Text style={styles.heading}>✨ Nouvelle idée brillante</Text>
              <Text style={styles.subheading}>
                Capture-la maintenant, évalue-la à froid plus tard. On ne change pas de projet
                sur un coup de tête.
              </Text>

              <Card style={{ gap: spacing.lg }}>
                <TextField
                  label="De quoi s'agit-il ?"
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Ex : Une extension Chrome pour..."
                  autoFocus
                />
                <TextField
                  label="Détails"
                  optional
                  value={description}
                  onChangeText={setDescription}
                  multiline
                  numberOfLines={2}
                />

                <View style={styles.ratings}>
                  <LabeledSlider
                    label="Excitation ressentie"
                    value={excitement}
                    onChange={setExcitement}
                    min={1}
                    max={5}
                    unit="/5"
                  />
                  <LabeledSlider
                    label="Alignement avec ta mission long terme"
                    value={alignment}
                    onChange={setAlignment}
                    min={1}
                    max={5}
                    unit="/5"
                  />
                  <LabeledSlider
                    label="Effort estimé"
                    value={effort}
                    onChange={setEffort}
                    min={1}
                    max={5}
                    unit="/5"
                  />
                </View>

                <Button
                  disabled={!title.trim()}
                  onPress={() => {
                    captureIdea(
                      title.trim(),
                      description.trim(),
                      Math.round(excitement),
                      Math.round(alignment),
                      Math.round(effort),
                    )
                    setSaved(true)
                  }}
                >
                  Mettre au coffre
                </Button>
              </Card>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  container: { padding: spacing.lg, gap: spacing.md },
  closeButton: { alignSelf: 'flex-end', padding: spacing.xs },
  closeText: { color: colors.textMuted, fontSize: 18 },
  heading: { color: colors.text, fontSize: 20, fontWeight: '700' },
  subheading: { color: colors.textMuted, fontSize: 14, lineHeight: 20 },
  ratings: {
    gap: spacing.md,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  savedBlock: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xxl, paddingHorizontal: spacing.lg },
  savedEmoji: { fontSize: 36 },
  savedTitle: { color: colors.text, fontSize: 18, fontWeight: '700' },
  savedText: { color: colors.textMuted, fontSize: 14, textAlign: 'center', marginBottom: spacing.md },
})
