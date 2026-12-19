import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  option: {
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  optionActive: { borderColor: colors.primary },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  radioActive: { borderColor: colors.primary, backgroundColor: colors.primary },
  name: { color: colors.textPrimary, fontSize: fontSize.md, fontWeight: '600' },
  hiddenTag: {
    marginLeft: spacing.sm,
    paddingVertical: 2,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.border,
  },
  hiddenText: { color: colors.textSecondary, fontSize: 11, fontWeight: '700' },
  effect: { color: colors.textSecondary, fontSize: fontSize.sm, marginTop: spacing.xs },
});