import { Image } from 'expo-image';
import { Text, View } from 'react-native';
import { spriteUrl } from '../../services/pokeapi';
import TypeBadge from '../TypeBadge/TypeBadge';
import { styles } from './PokemonSummaryCard_design';

// Placeholders: replace the values with real data once customization is built
const FIELDS = [
  { label: 'IV', value: '—' },
  { label: 'EV', value: '—' },
  { label: 'Nature', value: '—' },
  { label: 'Held item', value: '—' },
];

type Props = { pokemonId: number; name: string; types?: string[] };

export default function PokemonSummaryCard({ pokemonId, name, types }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Image source={{ uri: spriteUrl(pokemonId) }} style={styles.sprite} />
        <View>
          <Text style={styles.name}>{name}</Text>
          <View style={styles.badges}>
            {types?.map((t) => <TypeBadge key={t} type={t} />)}
          </View>
        </View>
      </View>

      <View style={styles.fields}>
        {FIELDS.map((f) => (
          <View key={f.label} style={styles.field}>
            <Text style={styles.fieldLabel}>{f.label}</Text>
            <Text style={styles.fieldValue}>{f.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}