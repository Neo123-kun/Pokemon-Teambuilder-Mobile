import { Pressable, Text, View } from 'react-native';
import { NATURES, NATURE_STATS, getNature, type NatureStat } from '../../data/natures';
import { STAT_LABELS } from '../../utils/build';
import { formatName } from '../../utils/format';
import { styles } from './NatureGrid_design';

const SHORT: Record<NatureStat, string> = {
  atk: 'Atk', def: 'Def', spa: 'SpA', spd: 'SpD', spe: 'Spe',
};

type Props = { value: string; onChange: (nature: string) => void };

export default function NatureGrid({ value, onChange }: Props) {
  const current = getNature(value);

  return (
    <View>
      <Text style={styles.summary}>
        {formatName(current.name)}{' '}
        {current.plus && current.minus ? (
          <>
            <Text style={styles.plus}>+{STAT_LABELS[current.plus]}</Text>
            {', '}
            <Text style={styles.minus}>−{STAT_LABELS[current.minus]}</Text>
          </>
        ) : (
          <Text style={styles.neutral}>(neutral)</Text>
        )}
      </Text>

      <View style={styles.row}>
        <View style={styles.corner}>
          <Text style={styles.cornerText}>+ / −</Text>
        </View>
        {NATURE_STATS.map((s) => (
          <View key={s} style={styles.headCell}>
            <Text style={[styles.headText, current.minus === s && styles.minus]}>
              −{SHORT[s]}
            </Text>
          </View>
        ))}
      </View>

      {NATURE_STATS.map((plus, r) => (
        <View key={plus} style={styles.row}>
          <View style={styles.sideCell}>
            <Text style={[styles.headText, current.plus === plus && styles.plus]}>
              +{SHORT[plus]}
            </Text>
          </View>
          {NATURE_STATS.map((minus, c) => {
            const nature = NATURES[r * 5 + c];
            const active = nature.name === current.name;
            return (
              <Pressable
                key={minus}
                style={[styles.cell, r === c && styles.cellNeutral, active && styles.cellActive]}
                onPress={() => onChange(nature.name)}
              >
                <Text
                  style={[styles.cellText, active && styles.cellTextActive]}
                  numberOfLines={1}
                >
                  {formatName(nature.name)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}

      <Text style={styles.hint}>Rows raise a stat, columns lower it. The diagonal is neutral.</Text>
    </View>
  );
}