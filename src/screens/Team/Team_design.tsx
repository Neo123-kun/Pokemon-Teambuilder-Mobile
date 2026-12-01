import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md },

  topRow: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  backButton: { marginRight: spacing.sm },
  nameInput: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: fontSize.xl,
    fontWeight: '700',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: spacing.xs,
  },

  count: { color: colors.textSecondary, marginBottom: spacing.sm },

  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  slot: {
    width: '48%',
    aspectRatio: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  slotEmpty: { borderStyle: 'dashed' },
  slotSprite: { width: '70%', height: '70%' },
  slotName: { color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '600' },
  removeBadge: {
    position: 'absolute',
    top: spacing.xs,
    right: spacing.xs,
    backgroundColor: colors.danger,
    borderRadius: radius.lg,
    padding: 2,
  },
  hint: { color: colors.textSecondary, fontSize: fontSize.sm, textAlign: 'center', marginTop: spacing.xs },

  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { color: colors.textSecondary, marginBottom: spacing.md },
  linkText: { color: colors.primary, fontWeight: '600' },
});