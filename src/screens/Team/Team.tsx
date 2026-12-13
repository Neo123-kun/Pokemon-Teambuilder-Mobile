import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CoverageMatrix from '../../components/CoverageMatrix/CoverageMatrix';
import PokemonPicker from '../../components/PokemonPicker/PokemonPicker';
import PokemonSummaryCard from '../../components/PokemonSummaryCard/PokemonSummaryCard';
import { getPokemon } from '../../data/pokemon';
import { spriteUrl } from '../../services/pokeapi';
import { useTeamStore } from '../../store/teamStore';
import { colors } from '../../theme';
import type { Member } from '../../utils/coverage';
import { formatName } from '../../utils/format';
import { styles } from './Team_design';

export default function Team() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const team = useTeamStore((s) => s.teams.find((t) => t.id === id));
  const { renameTeam, addPokemon, removePokemon } = useTeamStore();

  const [pickerOpen, setPickerOpen] = useState(false);

  const goHome = () => (router.canGoBack() ? router.back() : router.replace('/'));

  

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
  const entry = getPokemon(pid);
  return entry ? formatName(entry.name) : `#${pid}`;
};

const slots = Array.from({ length: 6 }, (_, i) => team.pokemon[i]);
const members: Member[] = slots.flatMap((pid) => {
  const types = pid ? getPokemon(pid)?.types : undefined;
  return pid && types && types.length > 0 ? [{ pokemonId: pid, types }] : [];
});

return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={goHome} hitSlop={10}>
            <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
          </Pressable>
          <TextInput
            style={styles.nameInput}
            defaultValue={team.name}
            onEndEditing={(e) => renameTeam(team.id, e.nativeEvent.text)}
            maxLength={24}
            selectTextOnFocus
          />
        </View>

        {/* 6 slots */}
        <View style={styles.grid}>
          {slots.map((pid, index) =>
            pid ? (
              <View key={index} style={styles.slot}>
                <Image source={{ uri: spriteUrl(pid) }} style={styles.slotSprite} />
                <Text style={styles.slotName} numberOfLines={1}>{nameOf(pid)}</Text>
                <Pressable
                  style={styles.removeBadge}
                  onPress={() => removePokemon(team.id, index)}
                  hitSlop={8}
                >
                  <Ionicons name="close" size={14} color={colors.textPrimary} />
                </Pressable>
              </View>
            ) : (
              <Pressable
                key={index}
                style={[styles.slot, styles.slotEmpty]}
                onPress={() => setPickerOpen(true)}
              >
                <Ionicons name="add" size={28} color={colors.textSecondary} />
              </Pressable>
            )
          )}
        </View>
        {/* Summary */}
        <Text style={styles.sectionTitle}>Summary</Text>
        {team.pokemon.length === 0 ? (
          <Text style={styles.emptyText}>Add a Pokémon to see its summary.</Text>
        ) : (
          team.pokemon.map((pid, i) => (
            <PokemonSummaryCard
              key={`${pid}-${i}`}
              pokemonId={pid}
              name={nameOf(pid)}
              types={getPokemon(pid)?.types}
            />
          ))
        )}

        {/* Coverage */}
        <Text style={styles.sectionTitle}>Coverage</Text>
        <CoverageMatrix members={members} />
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