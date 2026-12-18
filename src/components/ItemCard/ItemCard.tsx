import { Image } from 'expo-image';
import { Text, View } from 'react-native';
import { getItem, itemSpriteUrl } from '../../data/items';
import { formatName } from '../../utils/format';
import { styles } from './ItemCard_design';

type Props = { slug: string; compact?: boolean };

export default function ItemCard({ slug, compact }: Props) {
  const item = getItem(slug);
  return (
    <View style={styles.row}>
      <Image source={{ uri: itemSpriteUrl(slug) }} style={styles.sprite} contentFit="contain" />
      <View style={styles.info}>
        <Text style={styles.name}>{formatName(slug)}</Text>
        <Text style={styles.effect} numberOfLines={compact ? 2 : undefined}>
          {item?.effect || 'No description available.'}
        </Text>
      </View>
    </View>
  );
}