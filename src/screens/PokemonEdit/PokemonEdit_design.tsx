import { StyleSheet } from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.md, paddingBottom: spacing.xl },

  header: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  backButton: { marginRight: spacing.sm },
  headerTitle: { color: colors.textPrimary, fontSize: fontSize.lg, fontWeight: '700' },

  hero: { alignItems: 'center', marginBottom: spacing.md },
  heroArt: { width: 160, height: 160 },
  heroName: {
    color: colors.textPrimary,
    fontSize: fontSize.xl,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  heroBadges: { flexDirection: 'row', gap: spacing.xs, marginTop: spacing.xs },

  section: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  hint: { color: colors.textSecondary, fontSize: fontSize.sm, marginTop: spacing.xs },

  // Chosen item / move cards and the empty "add" rows
  selectedCard: {
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  actionText: { color: colors.primary, fontSize: fontSize.sm, fontWeight: '600' },
  removeText: { color: colors.danger, fontSize: fontSize.sm, fontWeight: '600' },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    borderRadius: radius.sm,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  addText: { color: colors.textSecondary, fontSize: fontSize.sm, marginLeft: spacing.xs },

  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: colors.border,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  chipActive: { borderColor: colors.textPrimary },
  chipDim: { opacity: 0.45 },
  chipLocked: { opacity: 0.35 },
  chipText: { color: colors.textPrimary, fontSize: fontSize.sm, fontWeight: '700' },

  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFoundText: { color: colors.textSecondary, marginBottom: spacing.md },
  linkText: { color: colors.primary, fontWeight: '600' },
});