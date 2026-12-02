import Slider from '@react-native-community/slider'
import { StyleSheet, Text, View } from 'react-native'
import { colors, spacing } from '../theme/colors'

interface Props {
  label: string
  value: number
  onChange: (v: number) => void
  min: number
  max: number
  step?: number
  unit?: string
  hint?: string
}

export function LabeledSlider({ label, value, onChange, min, max, step = 1, unit = '', hint }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>
          {value}
          {unit}
        </Text>
      </View>
      <Slider
        minimumValue={min}
        maximumValue={max}
        step={step}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor={colors.violet}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.violetLight}
      />
      {hint && <Text style={styles.hint}>{hint}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: colors.textMuted,
    fontSize: 14,
  },
  value: {
    color: colors.text,
    fontVariant: ['tabular-nums'],
    fontWeight: '600',
  },
  hint: {
    color: colors.textFaint,
    fontSize: 12,
  },
})
