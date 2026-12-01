import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PokemonPicker from '../../components/PokemonPicker/PokemonPicker';
import TypeCoveragePanel from '../../components/TypeCoveragePanel/TypeCoveragePanel';
import { usePokemonList } from '../../hooks/usePokemonList';
import { spriteUrl } from '../../services/pokeapi';
import { useTeamStore } from '../../store/teamStore';
import { colors } from '../../theme';
import { capitalize } from '../../utils/format';
import { styles } from './Team_design';


export default function Team() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const team = useTeamStore((s) => s.teams.find((t) => t.id === id));
  const { renameTeam, addPokemon, removePokemon } = useTeamStore();
  const { data: list } = usePokemonList();

  const [pickerOpen, setPickerOpen] = useState(false);

  if (!team) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>This team no longer exists.</Text>
          <Pressable onPress={() => router.replace('/')}>
            <Text style={styles.linkText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const nameOf = (pid: number) => {
    const found = list?.find((p) => p.id === pid);
    return found ? capitalize(found.name) : `#${pid}`;
  };

  const slots = Array.from({ length: 6 }, (_, i) => team.pokemon[i]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.hint}>Tap an empty slot to add a Pokémon.</Text>
          <TypeCoveragePanel pokemonIds={team.pokemon} />
        <View style={styles.topRow}>
          <Pressable style={styles.backButton} onPress={() => router.back()} hitSlop={10}>
            <Ionicons name="chevron-back" size={26} color={colors.textPrimary} />
          </Pressable>
          <TextInput
            style={styles.nameInput}
            defaultValue={team.name}
            onEndEditing={(e) => renameTeam(team.id, e.nativeEvent.text)}
            maxLength={24}
            selectTextOnFocus
          />
        </View>

        <Text style={styles.count}>{team.pokemon.length}/6 Pokémon</Text>

        <View style={styles.grid}>
          {slots.map((pid, index) =>
            pid ? (
              <View key={index} style={styles.slot}>
                <Image source={{ uri: spriteUrl(pid) }} style={styles.slotSprite} />
                <Text style={styles.slotName}>{nameOf(pid)}</Text>
                <Pressable
                  style={styles.removeBadge}
                  onPress={() => removePokemon(team.id, index)}
                  hitSlop={8}
                >
                  <Ionicons name="close" size={16} color={colors.textPrimary} />
                </Pressable>
              </View>
            ) : (
              <Pressable
                key={index}
                style={[styles.slot, styles.slotEmpty]}
                onPress={() => setPickerOpen(true)}
              >
                <Ionicons name="add" size={32} color={colors.textSecondary} />
              </Pressable>
            )
          )}
        </View>

        <Text style={styles.hint}>Tap an empty slot to add a Pokémon.</Text>
      </ScrollView>

      <PokemonPicker
        visible={pickerOpen}
        takenIds={team.pokemon}
        onClose={() => setPickerOpen(false)}
        onSelect={(pid) => {
          addPokemon(team.id, pid);
          setPickerOpen(false);
        }}
      />
    </SafeAreaView>
  );
}