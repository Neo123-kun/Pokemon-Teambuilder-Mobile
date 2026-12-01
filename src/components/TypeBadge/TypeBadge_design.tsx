import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  badge: {
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.border,
  },
  text: {
    color: colors.textPrimary,
    fontSize: fontSize.sm,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
});