import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native'
import { colors, radius, spacing } from '../theme/colors'

interface Props extends TextInputProps {
  label: string
  optional?: boolean
}

export function TextField({ label, optional, style, ...props }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {optional && <Text style={styles.optional}> (optionnel)</Text>}
      </Text>
      <TextInput
        placeholderTextColor={colors.textFaint}
        style={[styles.input, props.multiline && styles.multiline, style]}
        {...props}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  label: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
  optional: {
    color: colors.textFaint,
    fontWeight: '400',
  },
  input: {
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    color: colors.text,
    fontSize: 16,
  },
  multiline: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
})
