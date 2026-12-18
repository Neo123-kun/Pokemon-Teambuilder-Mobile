import { Text, View } from 'react-native';
import { getMove } from '../../data/moves';
import { colors } from '../../theme';
import { formatName } from '../../utils/format';
import TypeBadge from '../TypeBadge/TypeBadge';
import { styles } from './MoveCard_design';

const CLASS_COLOR = {
  physical: colors.physical,
  special: colors.special,
  status: colors.status,
};

const show = (v: number | null) => (v === null ? '-' : String(v));

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

type Props = { slug: string; compact?: boolean };

export default function MoveCard({ slug, compact }: Props) {
  const move = getMove(slug);
  if (!move) return <Text style={styles.effect}>{formatName(slug)}</Text>;

  return (
    <View>
      <View style={styles.topRow}>
        <Text style={styles.name}>{formatName(move.name)}</Text>
        <TypeBadge type={move.type} />
        <View style={[styles.classChip, { backgroundColor: CLASS_COLOR[move.cls] }]}>
          <Text style={styles.classText}>{formatName(move.cls)}</Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <Stat label="Power" value={show(move.power)} />
        <Stat label="Acc" value={show(move.acc)} />
        <Stat label="PP" value={show(move.pp)} />
        {move.prio !== 0 && (
          <Stat label="Priority" value={move.prio > 0 ? `+${move.prio}` : String(move.prio)} />
        )}
      </View>

      <Text style={styles.effect} numberOfLines={compact ? 2 : undefined}>
        {move.effect || 'No description available.'}
      </Text>
    </View>
  );
}