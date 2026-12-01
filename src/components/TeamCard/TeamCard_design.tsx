import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: { color: colors.textPrimary, fontSize: fontSize.lg, fontWeight: '600' },
  count: { color: colors.textSecondary, fontSize: fontSize.sm, marginTop: 2 },
  spriteRow: { flexDirection: 'row', marginTop: spacing.sm },
  sprite: { width: 44, height: 44, marginRight: spacing.xs },
  emptySlot: {
    width: 44,
    height: 44,
    marginRight: spacing.xs,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
  },
});