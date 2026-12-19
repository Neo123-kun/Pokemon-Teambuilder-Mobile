import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  title: { color: colors.textPrimary, fontSize: fontSize.lg, fontWeight: '600' },
  headerActions: { flexDirection: 'row', gap: spacing.md },
  closeText: { color: colors.primary, fontSize: fontSize.md, fontWeight: '600' },
  clearText: { color: colors.danger, fontSize: fontSize.md, fontWeight: '600' },

  search: {
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginHorizontal: spacing.md,
    marginBottom: spacing.sm,
    fontSize: fontSize.md,
  },
  chipScroll: { flexGrow: 0, flexShrink: 0, marginBottom: spacing.sm },  chipRow: { paddingHorizontal: spacing.md },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    marginRight: spacing.sm,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.textSecondary, fontSize: fontSize.sm },
  chipTextActive: { color: colors.textPrimary, fontWeight: '700' },

  count: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    marginHorizontal: spacing.md,
    marginBottom: spacing.xs,
  },
  row: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowSelected: { backgroundColor: colors.surface },
  emptyBox: { padding: spacing.xl, alignItems: 'center' },
  emptyText: { color: colors.textSecondary, textAlign: 'center' },
});