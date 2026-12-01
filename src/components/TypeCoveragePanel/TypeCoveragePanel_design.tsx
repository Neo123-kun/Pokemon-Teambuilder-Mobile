import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginTop: spacing.lg,
  },
  heading: { color: colors.textPrimary, fontSize: fontSize.lg, fontWeight: '600' },
  sub: { color: colors.textSecondary, fontSize: fontSize.sm, marginTop: 2, marginBottom: spacing.sm },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.md,
    fontWeight: '600',
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
    padding: 2,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  chipDanger: { borderColor: colors.danger },
  count: { color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '700', marginHorizontal: 6 },
  muted: { color: colors.textSecondary, fontSize: fontSize.sm },
});