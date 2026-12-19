import { Pressable, Text, View } from 'react-native';
import { useAbilityEffects } from '../../hooks/useAbilityEffects';
import type { PokemonAbility } from '../../services/pokeapi';
import { formatName } from '../../utils/format';
import { styles } from './AbilitySelector_design';

type Props = {
  abilities: PokemonAbility[];
  value: string | null;
  onChange: (name: string) => void;
};

export default function AbilitySelector({ abilities, value, onChange }: Props) {
  const effects = useAbilityEffects(abilities.map((a) => a.name));

  return (
    <View>
      {abilities.map((a) => {
        const active = a.name === value;
        const e = effects[a.name];
        const text =
          e?.text !== undefined
            ? e.text || 'No description available.'
            : e?.failed
              ? 'Description needs a connection.'
              : 'Loading description…';

        return (
          <Pressable
            key={a.name}
            style={[styles.option, active && styles.optionActive]}
            onPress={() => onChange(a.name)}
          >
            <View style={styles.topRow}>
              <View style={[styles.radio, active && styles.radioActive]} />
              <Text style={styles.name}>{formatName(a.name)}</Text>
              {a.hidden && (
                <View style={styles.hiddenTag}>
                  <Text style={styles.hiddenText}>Hidden</Text>
                </View>
              )}
            </View>
            <Text style={styles.effect}>{text}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}