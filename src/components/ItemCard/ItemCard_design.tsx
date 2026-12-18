import { StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../../theme';

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  sprite: { width: 40, height: 40, marginRight: spacing.sm },
  info: { flex: 1 },
  name: { color: colors.textPrimary, fontSize: fontSize.md, fontWeight: '600' },
  effect: { color: colors.textSecondary, fontSize: fontSize.sm, marginTop: 2 },
});