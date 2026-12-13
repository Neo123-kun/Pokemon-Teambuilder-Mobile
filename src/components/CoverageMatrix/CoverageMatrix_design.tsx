import { StyleSheet } from 'react-native';
import { spacing } from '../../theme';

export const styles = StyleSheet.create({
  wrap: { gap: spacing.md },
  wrapRow: { flexDirection: 'row' },
  cellRow: { flex: 1 }, // only used side by side; flex: 1 would collapse in a stacked column
});