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
  searchBox: {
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowDisabled: { opacity: 0.35 },
  sprite: { width: 52, height: 52, marginRight: spacing.sm },
  name: { color: colors.textPrimary, fontSize: fontSize.md, fontWeight: '500' },
  number: { color: colors.textSecondary, fontSize: fontSize.sm },
  stateBox: { padding: spacing.xl, alignItems: 'center' },
  stateText: { color: colors.textSecondary, textAlign: 'center', marginTop: spacing.sm },
  retryText: { color: colors.primary, fontWeight: '600', marginTop: spacing.sm },
});