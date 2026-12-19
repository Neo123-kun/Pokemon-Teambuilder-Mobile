import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },

  // Header: Back to home | Team name
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: spacing.sm,
    marginRight: spacing.sm,
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  backText: { color: colors.textPrimary, fontSize: fontSize.md },
  nameInput: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: '700',
    paddingVertical: spacing.xs,
  },

  // Slots (3 x 2)
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  slot: {
    width: '31.5%',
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
  slotSprite: { width: '65%', height: '65%' },
  slotName: { color: colors.textPrimary, fontSize: 11, fontWeight: '600' },
  removeBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: colors.danger,
    borderRadius: radius.lg,
    padding: 1,
  },
  hint: { color: colors.textSecondary, fontSize: fontSize.sm, textAlign: 'center' },

  sectionTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  emptyText: { color: colors.textSecondary, fontSize: fontSize.sm },

  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { color: colors.textSecondary, marginBottom: spacing.md },
  linkText: { color: colors.primary, fontWeight: '600' },

    sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  sectionHeaderTitle: { color: colors.textPrimary, fontSize: fontSize.lg, fontWeight: '600' },
});