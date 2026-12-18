import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: spacing.xs },
  name: { color: colors.textPrimary, fontSize: fontSize.md, fontWeight: '600', marginRight: spacing.xs },
  classChip: { paddingVertical: 3, paddingHorizontal: spacing.sm, borderRadius: radius.lg },
  classText: { color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '700' },
  statsRow: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs },
  stat: { flexDirection: 'row', alignItems: 'baseline' },
  statLabel: { color: colors.textSecondary, fontSize: 11, marginRight: 4 },
  statValue: { color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '700' },
  effect: { color: colors.textSecondary, fontSize: fontSize.sm, marginTop: spacing.xs },
});