import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';
import { getPokemon } from '../../data/pokemon';
import { colors } from '../../theme';
import { effectiveId, type PokemonBuild } from '../../utils/build';
import { formatName } from '../../utils/format';
import BuildSummary from '../BuildSummary/BuildSummary';
import PokemonArt from '../PokemonArt/PokemonArt';
import TypeBadge from '../TypeBadge/TypeBadge';
import { styles } from './TeamMemberCard_design';

type Props = {
  build: PokemonBuild;
  onPress: () => void;
};

export default function TeamMemberCard({ build, onPress }: Props) {
  const id = effectiveId(build);
  const entry = getPokemon(id);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <PokemonArt id={id} style={styles.sprite} />
        <View style={styles.info}>
          <Text style={styles.name}>{entry ? formatName(entry.name) : `#${id}`}</Text>
          <View style={styles.badges}>
            {entry?.types.map((t) => <TypeBadge key={t} type={t} />)}
          </View>
        </View>
        <View style={styles.editHint}>
          <Ionicons name="create-outline" size={16} color={colors.primary} />
          <Text style={styles.editText}>Edit</Text>
        </View>
      </View>

        <BuildSummary build={build} bare />
    </Pressable>
  );
}