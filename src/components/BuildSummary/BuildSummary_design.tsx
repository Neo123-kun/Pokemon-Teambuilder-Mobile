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
  title: { color: colors.textPrimary, fontSize: fontSize.lg, fontWeight: '600', marginBottom: spacing.sm },

  tags: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.xs },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: colors.border,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  tagSprite: { width: 22, height: 22, marginRight: 4 },
  tagText: { color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '600' },
  tagSub: { color: colors.textSecondary, fontSize: 11, marginLeft: 4 },
  plus: { color: colors.success },
  minus: { color: colors.danger },

  moves: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: spacing.xs },
  move: {
    width: '48.5%',
    paddingVertical: 6,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    marginBottom: spacing.xs,
    alignItems: 'center',
  },
  moveEmpty: { borderWidth: 1, borderStyle: 'dashed', borderColor: colors.border },
  moveText: { color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '700' },
  muted: { color: colors.textSecondary, fontWeight: '400' },

  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  statsTitle: { color: colors.textPrimary, fontSize: fontSize.md, fontWeight: '600' },
  levelRow: { flexDirection: 'row', gap: spacing.xs },
  levelChip: {
    paddingVertical: 3,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  levelChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  levelText: { color: colors.textSecondary, fontSize: fontSize.sm },
  levelTextActive: { color: colors.textPrimary, fontWeight: '700' },

  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 3 },
  headText: { color: colors.textSecondary, fontSize: 10, fontWeight: '700' },
  label: { width: 62, color: colors.textPrimary, fontSize: fontSize.sm },
  numCell: { width: 34, textAlign: 'center', color: colors.textSecondary, fontSize: fontSize.sm },
  finalCell: { width: 40, textAlign: 'center', color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '700' },
  barTrack: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.border,
    marginLeft: spacing.xs,
    overflow: 'hidden',
  },
  barFill: { height: '100%', backgroundColor: colors.secondary },

  footer: { color: colors.textSecondary, fontSize: fontSize.sm, marginTop: spacing.sm },
  bare: { marginTop: spacing.sm },
});