import { StyleSheet } from 'react-native';
import { colors, fontSize, radius } from '../../theme';

export const styles = StyleSheet.create({
  table: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    minHeight: 30,
  },
  headerRow: { minHeight: 40, backgroundColor: colors.background },
  typeCell: { width: 48, alignItems: 'center', justifyContent: 'center', paddingVertical: 4 },
  typeChip: { borderRadius: radius.sm, paddingVertical: 2, width: 40, alignItems: 'center' },
  typeChipText: { color: colors.textPrimary, fontSize: 10, fontWeight: '700' },
  cell: { flex: 1, alignItems: 'center', justifyContent: 'center', alignSelf: 'stretch' },
  cellText: { color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '700' },
  weak: { backgroundColor: colors.weakBg },
  resist: { backgroundColor: colors.resistBg },
  immune: { backgroundColor: colors.immuneBg },
  headSprite: { width: 30, height: 30 },
  totalCell: { width: 38, alignItems: 'center', justifyContent: 'center', alignSelf: 'stretch' },
  totalText: { color: colors.textSecondary, fontSize: fontSize.sm, fontWeight: '600' },
  totalDanger: { color: colors.danger },
  headLabel: { color: colors.textSecondary, fontSize: 10, fontWeight: '700' },
});