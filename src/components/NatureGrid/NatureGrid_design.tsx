import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  summary: { color: colors.textPrimary, fontSize: fontSize.md, fontWeight: '600', marginBottom: spacing.sm },
  plus: { color: colors.success },
  minus: { color: colors.danger },
  neutral: { color: colors.textSecondary, fontWeight: '400' },

  row: { flexDirection: 'row' },
  corner: { width: 44, justifyContent: 'center', alignItems: 'center' },
  cornerText: { color: colors.textSecondary, fontSize: 9 },
  sideCell: { width: 44, justifyContent: 'center', alignItems: 'center' },
  headCell: { flex: 1, alignItems: 'center', paddingVertical: 4 },
  headText: { color: colors.textSecondary, fontSize: 10, fontWeight: '700' },

  cell: {
    flex: 1,
    height: 38,
    margin: 1,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cellNeutral: { backgroundColor: colors.noneBg },
  cellActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  cellText: { color: colors.textSecondary, fontSize: 10 },
  cellTextActive: { color: colors.textPrimary, fontWeight: '700' },

  hint: { color: colors.textSecondary, fontSize: fontSize.sm, marginTop: spacing.sm },
});