import { Image } from 'expo-image';
import { Text, View } from 'react-native';
import { spriteUrl } from '../../services/pokeapi';
import { typeColors } from '../../theme';
import { ALL_TYPES, getMultiplier } from '../../utils/typeChart';
import { styles } from './EffectivenessTable_design';

type Props = {
  slots: (number | undefined)[];        // always 6 entries
  types: (string[] | undefined)[];      // aligned with slots
};

const label = (m: number) => {
  if (m === 0) return '0';
  if (m === 0.25) return '¼';
  if (m === 0.5) return '½';
  if (m === 1) return '';
  return String(m);
};

const cellStyle = (m: number) =>
  m === 0 ? styles.immune : m > 1 ? styles.weak : m < 1 ? styles.resist : null;

export default function EffectivenessTable({ slots, types }: Props) {
  return (
    <View style={styles.table}>
      <View style={[styles.row, styles.headerRow]}>
        <View style={styles.typeCell} />
        {slots.map((pid, i) => (
          <View key={i} style={styles.cell}>
            {pid ? <Image source={{ uri: spriteUrl(pid) }} style={styles.headSprite} /> : null}
          </View>
        ))}
        <View style={styles.totalCell}><Text style={styles.headLabel}>WEAK</Text></View>
        <View style={styles.totalCell}><Text style={styles.headLabel}>RES</Text></View>
      </View>

      {ALL_TYPES.map((type) => {
        const mults = slots.map((_, i) =>
          types[i] ? getMultiplier(type, types[i]!) : undefined
        );
        const weak = mults.filter((m) => m !== undefined && m > 1).length;
        const resist = mults.filter((m) => m !== undefined && m < 1).length;

        return (
          <View key={type} style={styles.row}>
            <View style={styles.typeCell}>
              <View style={[styles.typeChip, { backgroundColor: (typeColors as Record<string, string>)[type] }]}>
                <Text style={styles.typeChipText}>{type.slice(0, 3).toUpperCase()}</Text>
              </View>
            </View>

            {mults.map((m, i) => (
              <View key={i} style={[styles.cell, m !== undefined && cellStyle(m)]}>
                {m !== undefined && <Text style={styles.cellText}>{label(m)}</Text>}
              </View>
            ))}

            <View style={styles.totalCell}>
              <Text style={[styles.totalText, weak > resist && styles.totalDanger]}>
                {weak || ''}
              </Text>
            </View>
            <View style={styles.totalCell}>
              <Text style={styles.totalText}>{resist || ''}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}