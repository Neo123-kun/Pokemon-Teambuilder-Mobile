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
  closeText: { color: colors.primary, fontSize: fontSize.md, fontWeight: '600' },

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
    borderColor: 'transparent',
    backgroundColor: colors.border,
    marginRight: spacing.sm,
  },
  chipActive: { borderColor: colors.textPrimary },
  chipDim: { opacity: 0.5 },
  chipText: { color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '700' },

  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: spacing.md,
    marginBottom: spacing.xs,
  },
  toggleLabel: { color: colors.textSecondary, fontSize: fontSize.sm, flex: 1 },
  statusText: {
    color: colors.textSecondary,
    fontSize: fontSize.sm,
    marginHorizontal: spacing.md,
    marginBottom: spacing.xs,
  },
  retryText: { color: colors.primary, fontWeight: '600' },

  row: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowDisabled: { opacity: 0.35 },
  emptyBox: { padding: spacing.xl, alignItems: 'center' },
  emptyText: { color: colors.textSecondary, textAlign: 'center' },
});