import type { ReactNode } from 'react'
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native'
import { colors, radius, spacing } from '../theme/colors'

interface Props {
  children: ReactNode
  style?: StyleProp<ViewStyle>
  tone?: 'default' | 'subtle' | 'violet' | 'achieved'
}

export function Card({ children, style, tone = 'default' }: Props) {
  return <View style={[styles.base, toneStyles[tone], style]}>{children}</View>
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
  },
})

const toneStyles: Record<string, ViewStyle> = {
  default: { backgroundColor: colors.surface, borderColor: colors.border },
  subtle: { backgroundColor: colors.surfaceSubtle, borderColor: colors.border },
  violet: { backgroundColor: colors.violetBg, borderColor: colors.violetBorder },
  achieved: { backgroundColor: colors.violetBg, borderColor: colors.violetBorder },
}
