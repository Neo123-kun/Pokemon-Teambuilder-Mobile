import { Text, View } from 'react-native';
import { typeColors } from '../../theme';
import { styles } from './TypeBadge_design';

export default function TypeBadge({ type }: { type: string }) {
  const bg = (typeColors as Record<string, string>)[type];
  return (
    <View style={[styles.badge, bg ? { backgroundColor: bg } : null]}>
      <Text style={styles.text}>{type}</Text>
    </View>
  );
}