import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  sprite: { width: 48, height: 48, marginRight: spacing.sm },
  name: { color: colors.textPrimary, fontSize: fontSize.md, fontWeight: '600', marginBottom: 4 },
  badges: { flexDirection: 'row', gap: spacing.xs },
  fields: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  field: { width: '50%', marginBottom: spacing.xs },
  fieldLabel: { color: colors.textSecondary, fontSize: fontSize.sm },
  fieldValue: { color: colors.textPrimary, fontSize: fontSize.md },
});