import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';
import type { Team } from '../../store/teamStore';
import { colors } from '../../theme';
import { styles } from './TeamCard_design';

const spriteUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

type Props = {
  team: Team;
  onPress: () => void;
  onDelete: () => void;
};

export default function TeamCard({ team, onPress, onDelete }: Props) {
  const slots = Array.from({ length: 6 }, (_, i) => team.pokemon[i]);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.name}>{team.name}</Text>
          <Text style={styles.count}>{team.pokemon.length}/6 Pokémon</Text>
        </View>
        <Pressable onPress={onDelete} hitSlop={10}>
          <Ionicons name="trash-outline" size={20} color={colors.danger} />
        </Pressable>
      </View>

      <View style={styles.spriteRow}>
        {slots.map((id, i) =>
          id ? (
            <Image key={i} source={{ uri: spriteUrl(id) }} style={styles.sprite} />
          ) : (
            <View key={i} style={styles.emptySlot} />
          )
        )}
      </View>
    </Pressable>
  );
}