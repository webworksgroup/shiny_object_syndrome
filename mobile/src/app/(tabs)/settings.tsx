import { useState } from 'react'
import { Alert, ScrollView, Share, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { LabeledSlider } from '@/components/LabeledSlider'
import { TextField } from '@/components/TextField'
import { useAppState } from '@/hooks/useAppState'
import { colors, spacing } from '@/theme/colors'

export default function Settings() {
  const { state, updateDefaultCommitment, exportData, importData, resetAll } = useAppState()
  const [days, setDays] = useState(state.defaultCommitmentDays)
  const [importText, setImportText] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <Card style={{ gap: spacing.md }}>
          <View>
            <Text style={styles.cardTitle}>Engagement par défaut</Text>
            <Text style={styles.cardHint}>Durée minimale proposée pour chaque nouveau projet.</Text>
          </View>
          <LabeledSlider
            label=""
            value={days}
            onChange={setDays}
            min={14}
            max={180}
            unit=" j"
          />
          <Button
            variant="secondary"
            onPress={() => updateDefaultCommitment(Math.round(days))}
          >
            Enregistrer
          </Button>
        </Card>

        <Card style={{ gap: spacing.md }}>
          <View>
            <Text style={styles.cardTitle}>Exporter</Text>
            <Text style={styles.cardHint}>
              Toutes les données sont stockées sur cet appareil. Exporte régulièrement pour ne
              rien perdre.
            </Text>
          </View>
          <Button variant="secondary" onPress={() => Share.share({ message: exportData() })}>
            Partager mes données (.json)
          </Button>
        </Card>

        <Card style={{ gap: spacing.md }}>
          <View>
            <Text style={styles.cardTitle}>Importer</Text>
            <Text style={styles.cardHint}>Colle un export JSON précédemment partagé.</Text>
          </View>
          <TextField
            label=""
            value={importText}
            onChangeText={setImportText}
            placeholder="{ ... }"
            multiline
            numberOfLines={4}
          />
          <Button
            variant="secondary"
            disabled={!importText.trim()}
            onPress={() => {
              try {
                importData(importText.trim())
                setImportText('')
                Alert.alert('Import réussi')
              } catch {
                Alert.alert('Import échoué', "Le texte collé n'est pas un export valide.")
              }
            }}
          >
            Importer
          </Button>
        </Card>

        <Card tone="default" style={{ gap: spacing.md, borderColor: colors.roseBorder, backgroundColor: colors.roseBg }}>
          <Text style={[styles.cardTitle, { color: '#fca5a5' }]}>Zone dangereuse</Text>
          {!confirmReset ? (
            <Button variant="danger" onPress={() => setConfirmReset(true)}>
              Réinitialiser toutes les données
            </Button>
          ) : (
            <View style={{ gap: spacing.sm }}>
              <Text style={{ color: '#fca5a5', fontSize: 13 }}>Es-tu sûr·e ? Action irréversible.</Text>
              <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                <Button
                  variant="danger"
                  onPress={() => {
                    resetAll()
                    setConfirmReset(false)
                  }}
                  style={{ flex: 1 }}
                >
                  Confirmer
                </Button>
                <Button variant="ghost" onPress={() => setConfirmReset(false)} style={{ flex: 1 }}>
                  Annuler
                </Button>
              </View>
            </View>
          )}
        </Card>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  container: { padding: spacing.lg, gap: spacing.lg },
  cardTitle: { color: colors.text, fontSize: 16, fontWeight: '600' },
  cardHint: { color: colors.textFaint, fontSize: 13, marginTop: 2 },
})
