import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
  },
  title: { color: colors.textPrimary, fontSize: fontSize.md, fontWeight: '600' },
  caption: { color: colors.textSecondary, fontSize: 11, marginTop: 2, marginBottom: spacing.sm },

  tierRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  tierLabel: {
    width: 54,
    paddingVertical: 3,
    borderRadius: radius.sm,
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  toneBad: { backgroundColor: colors.badBg },
  toneGood: { backgroundColor: colors.goodBg },
  toneNone: { backgroundColor: colors.noneBg },
  toneNeutral: { backgroundColor: colors.border },
  tierMult: { color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '700' },
  tierName: { color: colors.textSecondary, fontSize: 9 },

  tierBody: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    minHeight: 30,
  },
  dash: { color: colors.textSecondary, fontSize: fontSize.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
    paddingHorizontal: 6,
    borderRadius: radius.sm,
    marginRight: 4,
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  chipSelected: { borderColor: colors.textPrimary },
  chipText: { color: colors.textPrimary, fontSize: 10, fontWeight: '700' },
  chipCount: { color: colors.textPrimary, fontSize: 10, fontWeight: '700', marginLeft: 3 },

  detail: {
    marginTop: spacing.xs,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  detailTitle: { color: colors.textSecondary, fontSize: fontSize.sm, marginBottom: spacing.xs },
  detailRow: { flexDirection: 'row', flexWrap: 'wrap' },
  detailItem: { alignItems: 'center', marginRight: spacing.sm, marginBottom: spacing.xs },
  detailSprite: { width: 36, height: 36 },
  detailName: { color: colors.textSecondary, fontSize: 10, maxWidth: 60 },
});