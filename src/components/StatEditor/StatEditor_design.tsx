import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  total: { color: colors.textSecondary, fontSize: fontSize.sm },
  actions: { flexDirection: 'row', gap: spacing.md },
  actionText: { color: colors.secondary, fontSize: fontSize.sm, fontWeight: '600' },

  row: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.xs },
  label: { width: 64, color: colors.textPrimary, fontSize: fontSize.sm },
  slider: { flex: 1, height: 36 },
  input: {
    width: 52,
    textAlign: 'center',
    color: colors.textPrimary,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingVertical: 4,
    fontSize: fontSize.md,
  },
});