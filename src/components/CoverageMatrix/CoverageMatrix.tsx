import { View, useWindowDimensions } from 'react-native';
import { buildDefenseTiers, buildOffenseTiers, type Member } from '../../utils/coverage';
import CoverageGrid from '../CoverageGrid/CoverageGrid';
import { styles } from './CoverageMatrix_design';

const SIDE_BY_SIDE_WIDTH = 700;

export default function CoverageMatrix({ members }: { members: Member[] }) {
  const { width } = useWindowDimensions();
  const sideBySide = width >= SIDE_BY_SIDE_WIDTH;

  return (
    <View style={[styles.wrap, sideBySide && styles.wrapRow]}>
      <View style={sideBySide ? styles.cellRow : undefined}>
        <CoverageGrid
          mode="defense"
          title="Defensive Matchups"
          caption="Damage taken, grouped by multiplier. A number shows how many Pokémon share it. Tap a type to see who."
          tiers={buildDefenseTiers(members)}
        />
      </View>
      <View style={sideBySide ? styles.cellRow : undefined}>
        <CoverageGrid
          mode="offense"
          title="Offensive Coverage"
          caption="Best damage your team deals using each Pokémon's own types. Tap a type to see who gets there."
          tiers={buildOffenseTiers(members)}
        />
      </View>
    </View>
  );
}