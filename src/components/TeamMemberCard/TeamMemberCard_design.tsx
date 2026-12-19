import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  header: { flexDirection: 'row', alignItems: 'center' },
  sprite: { width: 56, height: 56, marginRight: spacing.sm },
  info: { flex: 1 },
  name: { color: colors.textPrimary, fontSize: fontSize.lg, fontWeight: '700' },
  badges: { flexDirection: 'row', gap: spacing.xs, marginTop: 4 },
  editHint: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  editText: { color: colors.primary, fontSize: fontSize.sm, fontWeight: '600' },
});